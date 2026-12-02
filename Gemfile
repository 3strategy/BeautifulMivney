# frozen_string_literal: true

source "https://rubygems.org"

# Windows and JRuby does not include zoneinfo files, so bundle the tzinfo-data gem
# and associated library.
platforms :mingw, :x64_mingw, :mswin, :jruby do
  gem "tzinfo", ">= 1", "< 3"
  gem "tzinfo-data"
end

# Performance-booster for watching directories on Windows
gem "wdm", "~> 0.1", :platforms => [:mingw, :x64_mingw, :mswin]
  
# Use newer Jekyll for GitHub Actions builds
gem "jekyll", "~> 4.4"
# Optional but recommended: ensure a modern Rouge for highlighting
gem "rouge", ">= 3.30"

gemspec

# Read generated Astro lessons into the shared Jekyll layout.
gem "nokogiri", "~> 1.18"
