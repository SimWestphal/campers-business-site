provider "aws" {
  region = "eu-central-1"
  default_tags {
    tags = {
      project = "campers-business-site"
      env     = "dev"
    }
  }
}
