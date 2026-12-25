# QR-guided AGV robot

A self-driving robot that finds its position by reading QR codes with a camera. You can watch and control it from a website.

## How it works

```
Camera -> Raspberry Pi -> UART -> STM32 -> motors
               |
            Firebase <-> Website
```

1. The Raspberry Pi reads QR codes from the camera with OpenCV and pyzbar.
2. It sends the position to the STM32 over UART and saves it to Firebase.
3. The STM32F103 controls the motors. The project includes a PID controller.
4. The website shows the robot on a map grid and has a start/stop button.

## Files

| Path | Content |
|---|---|
| `Code Hardware/AGVROBOT/` | STM32F103C8 firmware (STM32CubeMX, IAR) |
| `Code Hardware/Raspberry/qr.py` | QR code reader for the Raspberry Pi |
| `Code Website/` | Login page and dashboard |

## Settings

Create a Firebase project, copy the two example files, then fill in your own values. The copies are ignored by Git.

```bash
cp "Code Hardware/Raspberry/firebase_config.example.py" "Code Hardware/Raspberry/firebase_config.py"
cp "Code Website/asset/js/firebase.example.js" "Code Website/asset/js/firebase.js"
```

## Run

- **STM32:** open `Code Hardware/AGVROBOT/EWARM/Project.eww` in IAR Embedded Workbench, then build and flash.
- **Raspberry Pi:**

  ```bash
  pip install opencv-python numpy pyzbar pyserial pyrebase
  cd "Code Hardware/Raspberry"
  python3 qr.py
  ```

- **Website:** open `Code Website/index.html` in a browser.
