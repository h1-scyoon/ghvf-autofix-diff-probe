# frozen_string_literal: true

module Util
  def self.greet(name)
    "hello #{name.to_s.gsub(/[^a-z]/i, '')}"
  end
end
