# Helen Coupland's portfolio

Use Ruby 3.3 or newer. The lockfile requires Bundler 2.5.22; older system Ruby
installations (for example, macOS's Ruby 2.6) cannot install that Bundler
version. With `rbenv` installed, set up the project toolchain with:
```sh
rbenv install 3.3.0
rbenv local 3.3.0
gem install bundler -v 2.5.22
```

Confirm `ruby --version` reports Ruby 3.3 or newer, then install and build:
```sh
bundle install
bundle exec jekyll build
```

Run `bundle exec jekyll serve` to preview locally. GitHub Pages builds the x$same HTML and Liquid templates when publishing from the repository branch.

Edit `_data/projects.yml` for work listings and `work/*.html` for project content.
