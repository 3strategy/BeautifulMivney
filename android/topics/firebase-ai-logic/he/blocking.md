---
layout: page
title: "Firebase AI Logic (LLM) — 3: מקפיאים את המסך"
subtitle: "מקלקלים את האפליקציה בכוונה ומחכים ל־Gemini על ה־UI thread"
permalink: /android/topics/firebase-ai-logic/he/blocking/
lang: he
translation_of: /android/topics/firebase-ai-logic/blocking/
menu_set: android
full-width: true
tags: [Android, Java, Firebase, AI, UI thread, ANR]
---

<a href="../" data-sequence-nav="prev">הקודם — 2: כפתור אחד ותשובה אחת</a> · [English]({{ '/android/topics/firebase-ai-logic/blocking/' | relative_url }}?lang=en)

{: .box-warning}
**הפעם מקלקלים את האפליקציה בכוונה.** התחילו אחרי שקיבלתם תשובה אמיתית מ־Gemini ב[שיעור 2](../). שמרו את הגרסה שעובדת כדי שתוכלו לחזור אליה בסוף הניסוי.

## 1. מחכים לתשובה בתוך פעולת הלחיצה

פתחו את **app > kotlin+java > החבילה שלכם > MainActivity**. הסירו את ארבע שורות ה־import האלה מהמקומות שבהם הן מופיעות והוסיפו את השורה האחרונה לצד שאר ה־imports.

```diff
-import androidx.core.content.ContextCompat;
-import com.google.common.util.concurrent.FutureCallback;
-import com.google.common.util.concurrent.Futures;
-import com.google.common.util.concurrent.ListenableFuture;
+import java.util.concurrent.ExecutionException;
```

במאזין הקיים `binding.askLlm.setOnClickListener` שבתוך `onCreate`, השאירו את השורות הראשונות שמעדכנות את הטקסט ל־**Thinking...**, משביתות את הכפתור ובונות את `prompt`. החליפו את הקטע שאחרי `.build();` לפי ההשוואה.

```diff
             .build();

-    // Start asynchronously: future is a handle, not the answer.
-    ListenableFuture<GenerateContentResponse> future = model.generateContent(prompt);
-    // Attach ONE callback object with TWO possible outcome methods.
-    Futures.addCallback(future, new FutureCallback<GenerateContentResponse>() {
-        /** Called on success; result is supplied by the callback mechanism. */
-        @Override
-        public void onSuccess(GenerateContentResponse result) {
-            if (isFinishing() || isDestroyed()) return;
-            String text = result.getText(); // SDK already decoded the response.
-            binding.answerLabel.setText(text != null ? text : "No text returned.");
-            binding.askLlm.setEnabled(true);
-        }
-
-        /** Called on failure; error describes what went wrong. */
-        @Override
-        public void onFailure(Throwable error) {
-            if (isFinishing() || isDestroyed()) return;
-            binding.answerLabel.setText("Request failed: " + error.getMessage());
-            binding.askLlm.setEnabled(true);
-        }
-    }, ContextCompat.getMainExecutor(this)); // Run BOTH callbacks on the UI thread.
-    // This click callback ends now; the screen does not wait for the answer.
+    try {
+        GenerateContentResponse result = model.generateContent(prompt).get();
+        String text = result.getText(); // SDK already decoded the response.
+        binding.answerLabel.setText(text != null ? text : "No text returned.");
+    } catch (InterruptedException error) {
+        Thread.currentThread().interrupt();
+        binding.answerLabel.setText("Request interrupted.");
+    } catch (ExecutionException error) {
+        binding.answerLabel.setText("Request failed: " + error.getCause());
+    } finally {
+        binding.askLlm.setEnabled(true);
+    }
 });
```

אנדרואיד מריץ את פעולת הלחיצה על ה־UI thread. הקריאה ל־`generateContent(prompt)` עדיין מחזירה future. הקריאה המיידית ל־`get()` גורמת לפעולת הלחיצה לחכות באותה שורה עד שהתוצאה מוכנה או עד שההמתנה נכשלת. `ExecutionException` עוטפת שגיאה מהבקשה, ו־`InterruptedException` מציינת שההמתנה נקטעה. הבלוק `finally` מפעיל שוב את הכפתור בסוף ההמתנה.

## 2. רואים את המסך קופא

1. **לפני העריכה**, לחצו על **Ask LLM** בגרסה של שיעור 2. הכיתוב **Thinking...** מופיע, ואפשר לגעת בתווית בזמן שהבקשה רצה.
2. **אחרי העריכה**, בנו והריצו את האפליקציה. לחצו על **Ask LLM** ומיד לחצו לחיצה ארוכה על תווית התשובה כדי לנסות לסמן טקסט. כל עוד ה־UI thread ממתין, האפליקציה לא יכולה לעבד את המחווה או לצייר מחדש את המסך. בדרך כלל תראו את הטקסט הישן עד שתופיע תשובה או שגיאה, אף שהשורה `setText("Thinking...")` כבר רצה לפני ההמתנה.
3. מדדו מהלחיצה עד שהתשובה מופיעה. אם Gemini מגיב אחרי 10–20 שניות, המסך יישאר קפוא בערך למשך אותן 10–20 שניות. זמן התגובה משתנה בין בקשות. אם התשובה מהירה מדי כדי לראות את הקיפאון, נסו לבקש תשובה ארוכה יותר, למשל `Explain Android callbacks in about 600 words with three examples.` אם אנדרואיד מציג **Application Not Responding (ANR)**, בחרו **Wait** אם האפשרות מופיעה ובדקו אם הבקשה מסתיימת. אירוע קלט שלא נענה במשך כחמש שניות עלול לגרום ל־ANR.

{: .box-note}
**למה המסך בשיעור 2 נשאר פעיל?** פעולת הלחיצה הסתיימה מיד אחרי רישום ה־callback, ולכן אנדרואיד היה פנוי לצייר את **Thinking...** ולקבל נגיעות. ה־callback עצמו רץ לזמן קצר על ה־UI thread כשהתשובה כבר הייתה מוכנה.

החזירו את הקוד של שיעור 2 והריצו שוב. ודאו ש־**Thinking...** מופיע בזמן ש־Gemini עובד.

[Firebase Java SDK](https://firebase.google.com/docs/reference/android/com/google/firebase/ai/java/GenerativeModelFutures) · [Java Future.get()](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/concurrent/Future.html#get()) · [Android ANRs](https://developer.android.com/topic/performance/issues/anr)
