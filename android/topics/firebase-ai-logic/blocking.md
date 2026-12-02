---
layout: page
title: "Firebase AI Logic (LLM) — 3: freeze the UI"
subtitle: "Break the app on purpose by waiting for Gemini on the UI thread"
permalink: /android/topics/firebase-ai-logic/blocking/
lang: en
menu_set: android
full-width: true
tags: [Android, Java, Firebase, AI, UI thread, ANR]
---

<style>
main {
  direction: ltr !important;
  text-align: left !important;
}
</style>

<a href="../" data-sequence-nav="prev">Previous — 2: one button, one answer</a> · [עברית]({{ '/android/topics/firebase-ai-logic/he/blocking/' | relative_url }}?lang=he)

{: .box-warning}
**Break the app on purpose.** Start with a successful Gemini response in [lesson 2](../). Save that working version so you can restore it after the experiment.

## 1. Wait inside the click handler

Open **app > kotlin+java > your package > MainActivity**. Remove these four imports wherever they appear and add the last import alongside the others.

```diff
-import androidx.core.content.ContextCompat;
-import com.google.common.util.concurrent.FutureCallback;
-import com.google.common.util.concurrent.Futures;
-import com.google.common.util.concurrent.ListenableFuture;
+import java.util.concurrent.ExecutionException;
```

Inside the existing `binding.askLlm.setOnClickListener` in `onCreate`, keep the first lines that set **Thinking...**, disable the button and build `prompt`. Replace the block immediately after `.build();` as shown here.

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

Android runs the click handler on the UI thread. The Java SDK still returns a future from `generateContent(prompt)`. Calling `get()` immediately makes the click handler wait on that line until the result is ready or the wait fails. `ExecutionException` wraps a failure from the request, and `InterruptedException` means the thread was interrupted while waiting. The `finally` block re-enables the button when the wait ends.

## 2. Make the freeze visible

1. **Before the edit**, press **Ask LLM** in lesson 2. **Thinking...** appears, and you can interact with the label while the request runs.
2. **After the edit**, build and run the app. Press **Ask LLM** and immediately press and hold the answer label to try selecting its text. The app cannot process the gesture or redraw while its UI thread is waiting. You will usually see the old text until the answer or error appears, even though `setText("Thinking...")` ran before the wait.
3. Time it from the tap to the visible answer. If Gemini takes 10–20 seconds to respond, the UI freezes for roughly those same 10–20 seconds. Actual latency varies. If the response is too fast to see the freeze, try asking for a longer answer, for example `Explain Android callbacks in about 600 words with three examples.` If Android shows **Application Not Responding (ANR)**, choose **Wait** if available and see whether the request finishes. An input event that goes unanswered for about five seconds can trigger an ANR.

{: .box-note}
**Why did lesson 2 stay responsive?** Its click handler returned immediately after registering the callback, so Android could draw **Thinking...** and process touches. The result callback itself ran briefly on the UI thread once the response was ready.

Restore the lesson 2 code and run it again. Check that **Thinking...** appears while Gemini is working.

[Firebase Java SDK](https://firebase.google.com/docs/reference/android/com/google/firebase/ai/java/GenerativeModelFutures) · [Java Future.get()](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/concurrent/Future.html#get()) · [Android ANRs](https://developer.android.com/topic/performance/issues/anr)
