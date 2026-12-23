# Resolve Mivney's own PDFs at build time. Yesodot links are handled separately
# by russian-questions.js using the availability list from that site.
require "set"

class LocalRussianQuestions < Liquid::Block
  LINK = %r{\[((\d+)[аб]?)\]\(/bagruyot/(\d{4}\.\d+\.205)/(?:oop/)?q\d+\.pdf(?:#page=\d+)?\)}

  def render(context)
    site = context.registers[:site]
    pages = context.registers[:page]["russian_question_pages"] || {}
    files = site.static_files.map(&:relative_path).to_set

    super.gsub(LINK) do |original|
      # The printed number is authoritative. In 2009 Hebrew q20.pdf is Q21,
      # and the Hebrew 2011 OOP splits live in a separate subdirectory.
      label, number, exam = Regexp.last_match.captures
      path = "/bagruyot/#{exam}/RUS/q#{number}.pdf"
      next original unless files.include?(path)

      # Hebrew page offsets need not match a translated or C#-only split.
      page = pages["#{exam}/#{label}"]
      fragment = page ? "#page=#{page}" : ""
      "[#{label} РУС](#{site.config["baseurl"]}#{path}#{fragment}){: hreflang=\"ru\"}"
    end
  end
end

Liquid::Template.register_tag("local_russian_questions", LocalRussianQuestions)
