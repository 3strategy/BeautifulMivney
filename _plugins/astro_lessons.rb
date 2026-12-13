require "nokogiri"

# Give Astro lessons the shared site layout in the combined build.
class AstroLessons < Jekyll::Generator
  priority :high

  def generate(site)
    site.static_files.delete_if do |file|
      next false unless file.relative_path.start_with?("/labs/") && file.extname == ".html"

      document = Nokogiri::HTML5(File.read(file.path, encoding: "UTF-8"))
      lesson = document.at_css("main[data-lab-lesson]")
      next false unless lesson

      directory = File.dirname(file.relative_path.delete_prefix("/"))
      page = Jekyll::PageWithoutAFile.new(site, site.source, directory, file.name)
      page.data.merge!(
        "layout" => "base",
        "title" => lesson["data-title"] || lesson.at_css("h1")&.text || document.title,
        "share-description" => document.at_css('meta[name="description"]')&.[]("content"),
        "lang" => document.at_css("html")["lang"],
        "direction" => document.at_css("html")["dir"],
        "canonical_url" => document.at_css('link[rel="canonical"]')&.[]("href"),
        "menu_set" => lesson["data-menu-set"],
        "nav-short" => true,
        "render_with_liquid" => false,
        "ext-css" => document.css('head link[rel="stylesheet"]').map { |link| link["href"] }
      )
      document.at_css("[data-standalone-header]")&.remove
      page.content = document.css("head script, head style").map(&:to_html).join + document.at_css("body").inner_html
      site.pages << page
      true
    end
  end
end
