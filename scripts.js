const startRecBtn = document.getElementById("start-rec");
const stopRecBtn = document.getElementById("stop-rec");
const playRecBtn = document.getElementById("play-rec");
const shareScreenBtn = document.getElementById("share-sc");
const screenShow = document.querySelector("#screen-show");
const devicesShowBtn = document.getElementById("devices-show");
const deviceShowList = document.querySelector(".av-dev");

let stream = null;
let recordedBlobs = [];
let mediaRecorder;
startRecBtn.disabled = true;

const shareScreenFunction = async () => {
  try {
    const displayMediaOptions = {
      video: {
        displaySurface: "browser",
      },
      audio: {
        suppressLocalAudioPlayback: false,
      },
      preferCurrentTab: false,
      selfBrowserSurface: "exclude",
      systemAudio: "include",
      surfaceSwitching: "include",
      monitorTypeSurfaces: "include",
    };

    stream = await navigator.mediaDevices.getDisplayMedia(displayMediaOptions);
    startRecBtn.disabled = false;
  } catch (error) {
    console.log(error);
  }
};

const startRecordingFunction = () => {
  if (!stream) {
    return console.log("Stream not available yet.");
  }
  mediaRecorder = new MediaRecorder(stream);
  mediaRecorder.ondataavailable = (e) => {
    console.log("Data available for recording.");
    recordedBlobs.push(e.data);
  };
  mediaRecorder.start();
};

const playRecordingFunction = () => {
  if (!recordedBlobs || recordedBlobs.length === 0) {
    return console.log("No recording available to play.");
  }
  const superBuffer = new Blob(recordedBlobs);
  screenShow.src = window.URL.createObjectURL(superBuffer);
  screenShow.controls = true;
  screenShow.play();
};

const stopRecordingFunction = () => {
  if (!mediaRecorder) {
    return console.log("Please record before stopping.");
  }
  mediaRecorder.stop();
};

const showAvailableDevicesFunction = async () => {
  console.log("show available devices function");
  try {
    const devices = await navigator.mediaDevices.enumerateDevices();
    devices.forEach((device) => {
      const li = document.createElement("li");
      li.textContent = device.kind;
      deviceShowList.appendChild(li);
      console.log(device);
    });
  } catch (error) {
    console.log(error);
  }
};

shareScreenBtn.addEventListener("click", shareScreenFunction);
startRecBtn.addEventListener("click", startRecordingFunction);
stopRecBtn.addEventListener("click", stopRecordingFunction);
playRecBtn.addEventListener("click", playRecordingFunction);
devicesShowBtn.addEventListener("click", showAvailableDevicesFunction);
