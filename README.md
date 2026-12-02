# QR Code Generator

A Minimal API and a Minimal Web Site that exposes an endpoint to generate QR Codes.

## Overview

QR Code Generator is a lightweight ASP.NET Core application that provides both a web interface and a RESTful API for generating QR codes. The application allows users to encode URLs, text, and other information into QR codes with customizable options including size and border settings.

### Key Features

- **Simple Web Interface**: User-friendly web UI for quick QR code generation
- **RESTful API**: `/qrcode` endpoint for programmatic QR code generation
- **Customizable Options**, **Rate Limiting** and **Output Caching**
- **Download Support**: Easily download generated QR codes as PNG images

## Using the web interface

The editor and preview sit side by side in a compact desktop layout and stack on narrow screens.

1. Enter a link or a line of text. Optionally adjust the pixels per module and the white border.
2. Select **Generate QR code** to preview the result and see the PNG dimensions.
3. Select **Download PNG** to save the image, or **Copy** to copy the API endpoint URI. The URI includes the content you entered.

If you edit the content or settings, generate again to update the preview and download.

## Try It Live

Experience the QR Code Generator in action: https://qrcodeassistant.azurewebsites.net
