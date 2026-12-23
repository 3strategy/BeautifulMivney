require "jekyll"
require_relative "../_plugins/local_russian_questions"

# Exercise translated files, missing splits, and links owned by Yesodot together.
files = %w[2009.6.205/RUS/q21.pdf 2011.6.205/RUS/q23.pdf 2015.6.205/RUS/q2.pdf
           2014.6.205/RUS/full.pdf 2014.6.205/RUS/q3Java.pdf]
file = Struct.new(:relative_path)
site = Struct.new(:static_files, :config).new(
  files.map { |path| file.new("/bagruyot/#{path}") }, { "baseurl" => "/preview" }
)
page = { "russian_question_pages" => { "2015.6.205/2б" => 4 } }
cases = {
  "[21](/bagruyot/2009.6.205/q20.pdf)" => "[21 РУС](/preview/bagruyot/2009.6.205/RUS/q21.pdf)",
  "[23](/bagruyot/2011.6.205/oop/q23.pdf)" => "[23 РУС](/preview/bagruyot/2011.6.205/RUS/q23.pdf)",
  "[2а](/bagruyot/2015.6.205/q2.pdf#page=2)" => "[2а РУС](/preview/bagruyot/2015.6.205/RUS/q2.pdf)",
  "[2б](/bagruyot/2015.6.205/q2.pdf#page=3)" => "[2б РУС](/preview/bagruyot/2015.6.205/RUS/q2.pdf#page=4)",
  "[3](/bagruyot/2014.6.205/q3.pdf#page=2)" => nil,
  "[4](https://יסודות.שלי.com/bagruyot/2016.6.381/q4.pdf)" => nil
}
cases.each do |source, translation|
  template = Liquid::Template.parse("{% local_russian_questions %}#{source}{% endlocal_russian_questions %}")
  result = template.render!({}, registers: { site: site, page: page })
  expected = translation ? translation + '{: hreflang="ru"}' : source
  raise "#{source} rendered as #{result}" unless result == expected
end
puts "#{cases.size} local Russian question checks passed"
