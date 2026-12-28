
to clone the nginx :   Stop-Process -Name nginx -Force
to run the nginx : Start-Process "C:\Users\ASUS\nginx-1.31.11\nginx.exe" -ArgumentList "-p", "C:\Users\ASUS\nginx-1.31.11", "-c", "$PWD\nginx.conf" -WindowStyle Hidden