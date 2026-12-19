resource "aws_iam_openid_connect_provider" "github" {
  url            = "https://token.actions.githubusercontent.com"
  client_id_list = ["sts.amazonaws.com"]
}


data "aws_iam_policy_document" "ci_plan_trust" {
  statement {
    effect  = "Allow"
    actions = ["sts:AssumeRoleWithWebIdentity"]

    principals {
      type        = "Federated"
      identifiers = [aws_iam_openid_connect_provider.github.arn]
    }

    condition {
      test     = "StringEquals"
      variable = "token.actions.githubusercontent.com:aud"
      values   = ["sts.amazonaws.com"]
    }

    condition {
      test     = "StringEquals"
      variable = "token.actions.githubusercontent.com:sub"
      values   = ["repo:SimWestphal/campers-business-site:pull_request"]
    }
  }
}


resource "aws_iam_role" "github_ci_plan" {
  name                 = "github-ci-plan"
  description          = "IAM role for Terraform Plan via GitHub Actions OIDC"
  assume_role_policy   = data.aws_iam_policy_document.ci_plan_trust.json
  max_session_duration = 3600 # Standard: 3600 seconds (1 hour), max. 43200 (12 hours)
}

data "aws_iam_policy_document" "ci_plan_permissions" {
  statement {
    sid       = "AllowStateBucketList"
    effect    = "Allow"
    actions   = ["s3:ListBucket"]
    resources = [aws_s3_bucket.tf_state.arn]
  }

  statement {
    sid    = "AllowStateObjectAccess"
    effect = "Allow"
    actions = [
      "s3:GetObject",
    ]
    resources = ["${aws_s3_bucket.tf_state.arn}/dev/terraform.tfstate"]
  }

}

resource "aws_iam_role_policy" "ci_plan_policy" {
  name   = "github-ci-plan-policy"
  role   = aws_iam_role.github_ci_plan.id
  policy = data.aws_iam_policy_document.ci_plan_permissions.json
}






data "aws_iam_policy_document" "ci_deploy_trust" {
  statement {
    effect  = "Allow"
    actions = ["sts:AssumeRoleWithWebIdentity"]

    principals {
      type        = "Federated"
      identifiers = [aws_iam_openid_connect_provider.github.arn]
    }

    condition {
      test     = "StringEquals"
      variable = "token.actions.githubusercontent.com:aud"
      values   = ["sts.amazonaws.com"]
    }

    condition {
      test     = "StringEquals"
      variable = "token.actions.githubusercontent.com:sub"
      values   = ["repo:SimWestphal/campers-business-site:environment:dev"]
    }
  }
}


resource "aws_iam_role" "github_ci_deploy" {
  name                 = "github-ci-deploy"
  description          = "IAM role for Terraform deploy via GitHub Actions OIDC"
  assume_role_policy   = data.aws_iam_policy_document.ci_deploy_trust.json
  max_session_duration = 3600 # Standard: 3600 seconds (1 hour), max. 43200 (12 hours)
}

data "aws_iam_policy_document" "ci_deploy_permissions" {
  statement {
    sid       = "AllowStateBucketList"
    effect    = "Allow"
    actions   = ["s3:ListBucket"]
    resources = [aws_s3_bucket.tf_state.arn]
  }

  statement {
    sid    = "AllowStateObjectAccess"
    effect = "Allow"
    actions = [
      "s3:GetObject",
      "s3:PutObject",
    ]
    resources = ["${aws_s3_bucket.tf_state.arn}/dev/terraform.tfstate", "${aws_s3_bucket.tf_state.arn}/dev/terraform.tfstate.tflock"]
  }

  statement {
    sid    = "AllowLockFileDelete"
    effect = "Allow"
    actions = [
      "s3:DeleteObject"
    ]
    resources = ["${aws_s3_bucket.tf_state.arn}/dev/terraform.tfstate.tflock"]
  }

}

resource "aws_iam_role_policy" "ci_deploy_policy" {
  name   = "github-ci-deploy-policy"
  role   = aws_iam_role.github_ci_deploy.id
  policy = data.aws_iam_policy_document.ci_deploy_permissions.json
}
