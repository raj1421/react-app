provider "aws" {
  region = "us-east-1"
}

resource "aws_instance" "app_server" {
  ami           = "ami-0c55b159cbfafe1d0"  # Amazon Linux 2
  instance_type = "t2.micro"

  tags = {
    Name = "SSO-App-Server"
  }
}

output "instance_ip" {
  value = aws_instance.app_server.public_ip
}