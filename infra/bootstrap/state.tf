resource "aws_s3_bucket" "tf_state" {
  bucket = "campers-business-site-tfstate-dev"

  lifecycle {
    prevent_destroy = true
  }
}

# 1. Versionierung aktivieren
resource "aws_s3_bucket_versioning" "tf_state" {
  bucket = aws_s3_bucket.tf_state.id
  versioning_configuration {
    status = "Enabled"
  }
}

# 2. Server-seitige Verschlüsselung (AES256)
resource "aws_s3_bucket_server_side_encryption_configuration" "tf_state" {
  bucket = aws_s3_bucket.tf_state.id
  rule {
    apply_server_side_encryption_by_default {
      sse_algorithm = "AES256"
    }
  }
}

# 3. Öffentlichen Zugriff komplett blockieren (alle 4 Schalter auf true)
resource "aws_s3_bucket_public_access_block" "tf_state" {
  bucket                  = aws_s3_bucket.tf_state.id
  block_public_acls       = true
  block_public_policy     = true
  ignore_public_acls      = true
  restrict_public_buckets = true
}

# 4. ACLs deaktivieren & Ownership erzwingen
resource "aws_s3_bucket_ownership_controls" "tf_state" {
  bucket = aws_s3_bucket.tf_state.id
  rule {
    object_ownership = "BucketOwnerEnforced"
  }
}

# 5. Nur HTTPS erlauben (unverschlüsseltes HTTP blockieren)
data "aws_iam_policy_document" "enforce_https" {
  statement {
    sid     = "DenyInsecureTransport"
    effect  = "Deny"
    actions = ["s3:*"]

    principals {
      type        = "*"
      identifiers = ["*"]
    }

    resources = [
      aws_s3_bucket.tf_state.arn,
      "${aws_s3_bucket.tf_state.arn}/*"
    ]

    condition {
      test     = "Bool"
      variable = "aws:SecureTransport"
      values   = ["false"]
    }
  }
}

resource "aws_s3_bucket_policy" "tf_state" {
  bucket = aws_s3_bucket.tf_state.id
  policy = data.aws_iam_policy_document.enforce_https.json

  # Stellt sicher, dass der Public Access Block zuerst greift
  depends_on = [aws_s3_bucket_public_access_block.tf_state]
}

