terraform {
  backend "s3" {
    bucket       = "campers-business-site-tfstate-dev"
    key          = "bootstrap/terraform.tfstate"
    region       = "eu-central-1"
    use_lockfile = true
    encrypt      = true
  }
}
