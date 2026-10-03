const students = [
    // ===== GULMI SECTION =====
    { name: "Aagaman Dahal", password: "gulmi1", section: "Gulmi" },
    { name: "Alina Gharti Magar", password: "gulmi2", section: "Gulmi" },
    { name: "Anup Lama", password: "gulmi3", section: "Gulmi" },
    { name: "Arik Yonhang", password: "gulmi4", section: "Gulmi" },
    { name: "Asheem Chand", password: "gulmi5", section: "Gulmi" },
    { name: "Dipesh Bastola", password: "gulmi6", section: "Gulmi" },
    { name: "Hoisher Tamang", password: "gulmi7", section: "Gulmi" },
    { name: "Jenisha Pun Magar", password: "gulmi8", section: "Gulmi" },
    { name: "Kabishree Khadka", password: "gulmi9", section: "Gulmi" },
    { name: "Kriyanshi Parajuli", password: "gulmi10", section: "Gulmi" },
    { name: "Marvin Mukhiya", password: "gulmi11", section: "Gulmi" },
    { name: "Miris Shrestha", password: "gulmi12", section: "Gulmi" },
    { name: "Phurba Tamang", password: "gulmi13", section: "Gulmi" },
    { name: "Reyansh Ghimire", password: "gulmi14", section: "Gulmi" },
    { name: "Rubibung Rai", password: "gulmi15", section: "Gulmi" },
    { name: "Saira Khanal", password: "gulmi16", section: "Gulmi" },
    { name: "Samriddhi Mandal", password: "gulmi17", section: "Gulmi" },
    { name: "Sandesh Syangtan", password: "gulmi18", section: "Gulmi" },
    { name: "Sanjog Shrestha", password: "gulmi19", section: "Gulmi" },
    { name: "Saujas Joshi", password: "gulmi20", section: "Gulmi" },
    { name: "Seliphung Rai", password: "gulmi21", section: "Gulmi" },
    { name: "Sijan Giri", password: "gulmi22", section: "Gulmi" },
    { name: "Sumit Bajagain", password: "gulmi23", section: "Gulmi" },
    { name: "Sunlight Singh Sunar", password: "gulmi24", section: "Gulmi" },
    { name: "Suyong Ghale", password: "gulmi25", section: "Gulmi" },
    { name: "Telly Gharti Magar", password: "gulmi26", section: "Gulmi" },
    { name: "Utsav Giri", password: "gulmi27", section: "Gulmi" },
    { name: "Yubik Shrestha", password: "gulmi28", section: "Gulmi" },

    // ===== HUMLA SECTION =====

    { name: "Aarav Ghimire", password: "humla1", section: "Humla" },
    { name: "Aarav Lama", password: "humla2", section: "Humla" },
    { name: "Aayush Ghimire", password: "humla3", section: "Humla" },
    { name: "Abhiraj Jaiswal", password: "humla4", section: "Humla" },
    { name: "Alish Ghimire", password: "humla5", section: "Humla" },
    { name: "Aryan Kumar Shah", password: "humla6", section: "Humla" },
    { name: "Bhabisha Ghimire", password: "humla7", section: "Humla" },
    { name: "Bidit Rimal", password: "humla8", section: "Humla" },
    { name: "Gahan Dangol", password: "humla9", section: "Humla" },
    { name: "Gaurab Nath", password: "humla10", section: "Humla" },
    { name: "Krijal Bishwokarma", password: "humla11", section: "Humla" },
    { name: "Kristina Bharati", password: "humla12", section: "Humla" },
    { name: "Prabikshya Thapa Magar", password: "humla13", section: "Humla" },
    { name: "Prayash Timalsina", password: "humla14", section: "Humla" },
    { name: "Prince Chaudhary", password: "humla15", section: "Humla" },
    { name: "Pushpanjali Magar", password: "humla16", section: "Humla" },
    { name: "Reedam Niraula", password: "humla17", section: "Humla" },
    { name: "Ritesh Nepali", password: "humla18", section: "Humla" },
    { name: "Sahas Gurung", password: "humla19", section: "Humla" },
    { name: "Sambhav Sanjel", password: "humla20", section: "Humla" },
    { name: "Samriddhi Rai", password: "humla21", section: "Humla" },
    { name: "Sreesha Kc", password: "humla22", section: "Humla" },
    { name: "Smarika Thami", password: "humla23", section: "Humla" },
    { name: "Subarna Neupane", password: "humla24", section: "Humla" },
    { name: "Suhana Bishwokarma", password: "humla25", section: "Humla" },
    { name: "Susan Shrestha", password: "humla26", section: "Humla" },
    { name: "Yunsika Paija", password: "humla27", section: "Humla" },
    { name: "Yusen Magar", password: "humla28", section: "Humla" },

    // ===== ILLAM SECTION =====

    { name: "Aahan Yadav", password: "illam1", section: "Illam" },
    { name: "Aakriti Shah", password: "illam2", section: "Illam" },
    { name: "Aarjit Ghimire", password: "illam3", section: "Illam" },
    { name: "Aarush Sanjel", password: "illam4", section: "Illam" },
    { name: "Aayan Ansari", password: "illam5", section: "Illam" },
    { name: "Adhyan Bhulun", password: "illam6", section: "Illam" },
    { name: "Adrim Grurung", password: "illam7", section: "Illam" },
    { name: "Amrit Chaudhary", password: "illam8", section: "Illam" },
    { name: "Anjan Magar", password: "illam9", section: "Illam" },
    { name: "Ashim Achrya", password: "illam10", section: "Illam" },
    { name: "Brinshu Ghimire", password: "illam11", section: "Illam" },
    { name: "Dibyank Chaudhary", password: "illam12", section: "Illam" },
    { name: "Drishtanta Dahal", password: "illam13", section: "Illam" },
    { name: "Eliyanah Thapa", password: "illam14", section: "Illam" },
    { name: "Jaanvi Mahat", password: "illam15", section: "Illam" },
    { name: "Kripa Subedi", password: "illam16", section: "Illam" },
    { name: "Krisha Gupta", password: "illam17", section: "Illam" },
    { name: "Mingsohang Limbu", password: "illam18", section: "Illam" },
    { name: "Nisan Paija", password: "illam19", section: "Illam" },
    { name: "Rabisan Shrestha", password: "illam20", section: "Illam" },
    { name: "Riyansh Budha Magar", password: "illam21", section: "Illam" },
    { name: "Roman Adhikari", password: "illam22", section: "Illam" },
    { name: "Shreeyan Bista", password: "illam23", section: "Illam" },
    { name: "Suaani Lama", password: "illam24", section: "Illam" },
    { name: "Sumit Pudasainee", password: "illam25", section: "Illam" },
    { name: "Symon Negi", password: "illam26", section: "Illam" },
    { name: "Udinsh Thapa Magar", password: "illam27", section: "Illam" },
    { name: "Uzzen Rai", password: "illam28", section: "Illam" },

    // ===== JAJARAKOT SECTION =====

    { name: "Aakankshya Kalikoti", password: "jajarkot1", section: "Jajarkot" },
    { name: "Aarohi Lama", password: "jajarkot2", section: "Jajarkot" },
    { name: "Aarushi Pandey", password: "jajarkot3", section: "Jajarkot" },
    { name: "Angella Dallakoti", password: "jajarkot4", section: "Jajarkot" },
    { name: "Aprina Thapa Magar", password: "jajarkot5", section: "Jajarkot" },
    { name: "Bibek Dahal", password: "jajarkot6", section: "Jajarkot" },
    { name: "Divyansh Kumar Nayak", password: "jajarkot7", section: "Jajarkot" },
    { name: "Himanshu Thakur", password: "jajarkot8", section: "Jajarkot" },
    { name: "Ira Achrya", password: "jajarkot9", section: "Jajarkot" },
    { name: "Ishmak Paudel", password: "jajarkot10", section: "Jajarkot" },
    { name: "Jason Shrestha", password: "jajarkot11", section: "Jajarkot" },
    { name: "Kosish Sapkota", password: "jajarkot12", section: "Jajarkot" },
    { name: "Krish Shrestha", password: "jajarkot13", section: "Jajarkot" },
    { name: "Mayank Rai", password: "jajarkot14", section: "Jajarkot" },
    { name: "Pravash Khadka", password: "jajarkot15", section: "Jajarkot" },
    { name: "Rajiv Shrestha", password: "jajarkot16", section: "Jajarkot" },
    { name: "Renisha Bhandari", password: "jajarkot17", section: "Jajarkot" },
    { name: "Rihana Diyali", password: "jajarkot18", section: "Jajarkot" },
    { name: "Roman Magar", password: "jajarkot19", section: "Jajarkot" },
    { name: "Samarpan Moktan", password: "jajarkot20", section: "Jajarkot" },
    { name: "Samrat Shrestha", password: "jajarkot21", section: "Jajarkot" },
    { name: "Selina Sunuwar", password: "jajarkot22", section: "Jajarkot" },
    { name: "Shivam Kumar Shah", password: "jajarkot23", section: "Jajarkot" },
    { name: "Shreedev Khadka", password: "jajarkot24", section: "Jajarkot" },
    { name: "Shubham Shrestha", password: "jajarkot25", section: "Jajarkot" },
    { name: "Suyan Bashyal", password: "jajarkot26", section: "Jajarkot" },
    { name: "Utsab Ghimire", password: "jajarkot27", section: "Jajarkot" },
    { name: "Khusi Shahi", password: "jajarkot28", section: "Jajarkot" }
];


// LOGIN
function login() {
    let u = document.getElementById("username").value.trim().toLowerCase();
    let p = document.getElementById("password").value;

    if (!u || !p) {
        alert("Please fill all fields");
        return;
    }

    let valid = students.find(
        s => s.name.toLowerCase() === u && s.password === p
    );

    if (valid) {
        localStorage.setItem("student", valid.name);
        localStorage.setItem("studentSection", valid.section);
        window.location.href = "home.html";
    } else {
        alert("Invalid login ❌");
    }
}


// ---------------- FIXED START TIME ----------------
const examStart = new Date("2026-05-13T18:45:00+05:45");


// CHECK START
function checkStart() {
    let now = new Date();

    if (now < examStart) {
        alert("Exam starts at 6:45 PM (NPT). Please wait.");
        return false;
    }

    return true;
}


// ---------------- VOICE ALERT FUNCTION ----------------
function speakMessage(message) {
    try {
        window.speechSynthesis.cancel();

        const utterance = new SpeechSynthesisUtterance(message);

        utterance.lang = 'en-US';
        utterance.rate = 0.9;
        utterance.pitch = 1;
        utterance.volume = 1;

        window.speechSynthesis.speak(utterance);

        console.log(`🔊 Voice Alert: ${message}`);

    } catch (e) {
        console.log("Speech synthesis not supported");
    }
}


// ---------------- RANDOM QUESTIONS ----------------
function getRandom(arr, n) {
    return arr.sort(() => 0.5 - Math.random()).slice(0, n);
}


// ---------------- EXAM INIT ----------------
let selected = [];
let answers = {};
let time = 1200;

let voiceAlertTriggered5Min = false;
let voiceAlertTriggered1Min = false;
let examStartedVoiceTriggered = false;


function initExam() {

    if (!checkStart()) return;

    selected = allQuestions;

    let qDiv = document.getElementById("questions");
    let nav = document.getElementById("nav");

    qDiv.innerHTML = "";
    nav.innerHTML = "";

    selected.forEach((q, i) => {

        let questionBox = document.createElement("div");

        questionBox.id = "q" + (i + 1);
        questionBox.className = "q-box";


        let questionText = document.createElement("p");

        questionText.innerText =
            (i + 1) + ". " + q.question;

        questionBox.appendChild(questionText);


        if (q.image) {

            let img = document.createElement("img");

            img.src = q.image;

            img.style.maxWidth = "600px";
            img.style.maxHeight = "350px";
            img.style.display = "block";
            img.style.margin = "15px auto";

            questionBox.appendChild(img);
        }


        if (q.images) {

            q.images.forEach(imagePath => {

                let img = document.createElement("img");

                img.src = imagePath;

                img.style.maxWidth = "600px";
                img.style.maxHeight = "350px";
                img.style.display = "block";
                img.style.margin = "15px auto";

                questionBox.appendChild(img);
            });
        }


        q.options.forEach((opt, optionIndex) => {

            let label = document.createElement("label");

            label.style.display = "block";
            label.style.margin = "12px 0";


            let radio = document.createElement("input");

            radio.type = "radio";
            radio.name = "q" + i;


            if (typeof opt === "string") {

                radio.value = opt;

                radio.onchange = () =>
                    saveAns(i, opt);

                label.appendChild(radio);

                label.appendChild(
                    document.createTextNode(" " + opt)
                );

            } else {

                radio.value = opt.text;

                radio.onchange = () =>
                    saveAns(i, opt.text);

                label.appendChild(radio);


                if (opt.text) {

                    label.appendChild(
                        document.createTextNode(
                            " " + opt.text
                        )
                    );
                }


                if (opt.image) {

                    let img =
                        document.createElement("img");

                    img.src = opt.image;

                    img.style.maxWidth = "300px";
                    img.style.maxHeight = "200px";
                    img.style.display = "block";
                    img.style.margin = "8px 0 8px 25px";

                    label.appendChild(img);
                }
            }


            questionBox.appendChild(label);
        });


        qDiv.appendChild(questionBox);


        let btn = document.createElement("button");

        btn.innerText = i + 1;
        btn.className = "q-btn";


        btn.onclick = () => {

            document.getElementById(
                "q" + (i + 1)
            ).scrollIntoView({
                behavior: "smooth"
            });
        };


        nav.appendChild(btn);

    });


    addCameraMonitorWithSound();

    startTimer();


    // 🔥 VOICE: EXAM STARTED
    if (!examStartedVoiceTriggered) {

        setTimeout(() => {

            speakMessage(
                "Exam started. Good luck! You have 20 minutes to complete your exam."
            );

            examStartedVoiceTriggered = true;

        }, 1000);
    }
}


// Camera monitoring with eye tracking and sound alerts
// ============================================================

function addCameraMonitorWithSound() {

    const cameraContainer =
        document.createElement("div");

    cameraContainer.id = "camera-monitor";

    cameraContainer.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    width: 350px;
    height: 260px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border-radius: 15px;
    z-index: 9999;
    cursor: move;
    box-shadow: 0 10px 40px rgba(0,0,0,0.3), 0 0 0 2px rgba(255,255,255,0.1) inset;
    overflow: hidden;
    backdrop-filter: blur(5px);
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  `;


    const headerBar =
        document.createElement("div");

    headerBar.style.cssText = `
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 35px;
    background: linear-gradient(135deg, rgba(0,0,0,0.7), rgba(0,0,0,0.5));
    backdrop-filter: blur(10px);
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 12px;
    z-index: 10001;
    border-radius: 15px 15px 0 0;
    border-bottom: 1px solid rgba(255,255,255,0.2);
  `;


    const titleSection =
        document.createElement("div");

    titleSection.style.cssText = `
    display: flex;
    align-items: center;
    gap: 8px;
    color: white;
    font-size: 12px;
    font-weight: 600;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    text-shadow: 0 1px 2px rgba(0,0,0,0.3);
  `;


    const cameraIcon =
        document.createElement("span");

    cameraIcon.innerHTML = "📹";

    cameraIcon.style.cssText = `
    font-size: 14px;
    filter: drop-shadow(0 1px 2px rgba(0,0,0,0.3));
  `;


    const titleText =
        document.createElement("span");

    titleText.innerText =
        "EYE MONITORING ACTIVE";

    titleText.style.cssText =
        `letter-spacing: 1px;`;


    titleSection.appendChild(cameraIcon);
    titleSection.appendChild(titleText);


    const warningIndicator =
        document.createElement("div");

    warningIndicator.style.cssText = `
    background: rgba(255, 193, 7, 0.9);
    color: #856404;
    padding: 2px 8px;
    border-radius: 12px;
    font-size: 10px;
    font-weight: bold;
    display: none;
    align-items: center;
    gap: 4px;
  `;

    warningIndicator.innerHTML =
        "⚠️ WARNING";


    const buttonsContainer =
        document.createElement("div");

    buttonsContainer.style.cssText = `
    display: flex;
    gap: 8px;
    align-items: center;
  `;


    buttonsContainer.appendChild(
        warningIndicator
    );


    const minimizeBtn =
        document.createElement("button");

    minimizeBtn.innerHTML = "−";

    minimizeBtn.style.cssText = `
    background: rgba(255,255,255,0.2);
    color: white;
    border: none;
    border-radius: 50%;
    width: 24px;
    height: 24px;
    cursor: pointer;
    font-size: 16px;
    font-weight: bold;
    transition: all 0.2s ease;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: monospace;
  `;


    minimizeBtn.onmouseover = () => {

        minimizeBtn.style.background =
            "rgba(255,255,255,0.4)";

        minimizeBtn.style.transform =
            "scale(1.1)";
    };


    minimizeBtn.onmouseout = () => {

        minimizeBtn.style.background =
            "rgba(255,255,255,0.2)";

        minimizeBtn.style.transform =
            "scale(1)";
    };


    const closeBtn =
        document.createElement("button");

    closeBtn.innerHTML = "✕";

    closeBtn.style.cssText = `
    background: rgba(220, 53, 69, 0.8);
    color: white;
    border: none;
    border-radius: 50%;
    width: 24px;
    height: 24px;
    cursor: pointer;
    font-size: 14px;
    font-weight: bold;
    transition: all 0.2s ease;
    display: flex;
    align-items: center;
    justify-content: center;
  `;


    closeBtn.onmouseover = () => {

        closeBtn.style.background =
            "rgba(220, 53, 69, 1)";

        closeBtn.style.transform =
            "scale(1.1)";
    };


    closeBtn.onmouseout = () => {

        closeBtn.style.background =
            "rgba(220, 53, 69, 0.8)";

        closeBtn.style.transform =
            "scale(1)";
    };


    buttonsContainer.appendChild(minimizeBtn);
    buttonsContainer.appendChild(closeBtn);

    headerBar.appendChild(titleSection);
    headerBar.appendChild(buttonsContainer);


    const videoWrapper =
        document.createElement("div");

    videoWrapper.style.cssText = `
    position: absolute;
    top: 35px;
    left: 0;
    right: 0;
    bottom: 0;
    overflow: hidden;
    background: #000;
  `;


    const video =
        document.createElement("video");

    video.id = "exam-video";

    video.style.cssText = `
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scaleX(-1);
  `;

    video.autoplay = true;
    video.playsInline = true;


    const canvas =
        document.createElement("canvas");

    canvas.style.cssText = `
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
  `;


    const recordingIndicator =
        document.createElement("div");

    recordingIndicator.style.cssText = `
    position: absolute;
    top: 45px;
    left: 12px;
    background: rgba(76, 175, 80, 0.9);
    color: white;
    padding: 4px 8px;
    border-radius: 20px;
    font-size: 10px;
    font-weight: bold;
    z-index: 10000;
    display: flex;
    align-items: center;
    gap: 6px;
    font-family: monospace;
    backdrop-filter: blur(5px);
    box-shadow: 0 2px 8px rgba(0,0,0,0.2);
  `;


    const greenDot =
        document.createElement("div");

    greenDot.style.cssText = `
    width: 8px;
    height: 8px;
    background: #4caf50;
    border-radius: 50%;
    animation: pulse 1.5s infinite;
  `;


    const recordingText =
        document.createElement("span");

    recordingText.innerText =
        "TRACKING";


    recordingIndicator.appendChild(greenDot);
    recordingIndicator.appendChild(recordingText);


    videoWrapper.appendChild(video);
    videoWrapper.appendChild(canvas);

    cameraContainer.appendChild(headerBar);
    cameraContainer.appendChild(videoWrapper);
    cameraContainer.appendChild(recordingIndicator);

    document.body.appendChild(cameraContainer);


    const style =
        document.createElement('style');

    style.textContent = `
    @keyframes pulse {
      0% {
        opacity: 1;
        transform: scale(1);
      }
      50% {
        opacity: 0.5;
        transform: scale(1.2);
      }
      100% {
        opacity: 1;
        transform: scale(1);
      }
    }

    @keyframes shake {
      0%, 100% { transform: translateX(0); }
      25% { transform: translateX(-5px); }
      75% { transform: translateX(5px); }
    }

    @keyframes warningPulse {
      0% { opacity: 1; transform: scale(1); }
      50% { opacity: 0.7; transform: scale(1.05); }
      100% { opacity: 1; transform: scale(1); }
    }

    @keyframes soundWave {
      0% {
        box-shadow: 0 0 0 0 rgba(255, 0, 0, 0.7);
      }

      70% {
        box-shadow: 0 0 0 10px rgba(255, 0, 0, 0);
      }

      100% {
        box-shadow: 0 0 0 0 rgba(255, 0, 0, 0);
      }
    }
  `;

    document.head.appendChild(style);


    function playWarningSound() {

        try {

            const audioCtx =
                new(
                    window.AudioContext ||
                    window.webkitAudioContext
                )();

            const oscillator =
                audioCtx.createOscillator();

            const gainNode =
                audioCtx.createGain();


            oscillator.connect(gainNode);
            gainNode.connect(audioCtx.destination);


            oscillator.type = 'sine';

            oscillator.frequency.value =
                880;

            gainNode.gain.value =
                0.3;


            oscillator.start();


            gainNode.gain.exponentialRampToValueAtTime(
                0.00001,
                audioCtx.currentTime + 0.5
            );


            oscillator.stop(
                audioCtx.currentTime + 0.5
            );


            if (
                audioCtx.state ===
                'suspended'
            ) {

                audioCtx.resume();
            }

        } catch (e) {

            try {

                const audioContext =
                    new(
                        window.AudioContext ||
                        window.webkitAudioContext
                    )();

                const sampleRate =
                    44100;

                const duration =
                    0.5;

                const samples =
                    duration * sampleRate;

                const buffer =
                    audioContext.createBuffer(
                        1,
                        samples,
                        sampleRate
                    );

                const channelData =
                    buffer.getChannelData(0);


                for (
                    let i = 0; i < samples; i++
                ) {

                    channelData[i] =
                        Math.sin(
                            2 *
                            Math.PI *
                            880 *
                            i /
                            sampleRate
                        );


                    if (
                        i >
                        samples * 0.8
                    ) {

                        channelData[i] *=
                            (
                                1 -
                                (
                                    i -
                                    samples * 0.8
                                ) /
                                (
                                    samples * 0.2
                                )
                            );
                    }
                }


                const source =
                    audioContext.createBufferSource();

                source.buffer = buffer;

                source.connect(
                    audioContext.destination
                );

                source.start();


                if (
                    audioContext.state ===
                    'suspended'
                ) {

                    audioContext.resume();
                }

            } catch (e2) {

                console.log(
                    "Audio not supported in this browser"
                );
            }
        }
    }


    let warningTimeout = null;
    let lastWarningTime = 0;
    let violationCount = 0;


    function triggerWarning(message) {

        const now = Date.now();


        if (
            now - lastWarningTime <
            3000
        ) return;


        lastWarningTime = now;


        playWarningSound();


        violationCount++;


        console.log(
            `⚠️ Warning ${violationCount}: ${message}`
        );


        warningIndicator.style.display =
            "flex";

        warningIndicator.style.animation =
            "warningPulse 0.5s ease";


        cameraContainer.style.border =
            "3px solid #ff0000";

        cameraContainer.style.animation =
            "soundWave 0.5s ease";

        cameraContainer.style.boxShadow =
            "0 0 20px rgba(255,0,0,0.5)";


        recordingIndicator.style.background =
            "rgba(220, 53, 69, 0.9)";

        greenDot.style.background =
            "#ff0000";

        recordingText.innerText =
            "WARNING!";


        const warningMsg =
            document.createElement("div");

        warningMsg.style.cssText = `
      position: fixed;
      top: 20%;
      left: 50%;
      transform: translate(-50%, -50%);
      background: linear-gradient(135deg, #ff6b6b, #ee5a24);
      color: white;
      padding: 15px 30px;
      border-radius: 50px;
      font-size: 20px;
      font-weight: bold;
      z-index: 100000;
      box-shadow: 0 5px 20px rgba(0,0,0,0.3);
      animation: shake 0.5s ease;
      font-family: 'Segoe UI', sans-serif;
      white-space: nowrap;
      text-align: center;
    `;


        warningMsg.innerHTML =
            `⚠️ ${message} ⚠️`;


        document.body.appendChild(
            warningMsg
        );


        setTimeout(() => {

            if (
                warningMsg &&
                warningMsg.parentNode
            ) {

                warningMsg.style.opacity =
                    "0";

                warningMsg.style.transition =
                    "opacity 0.5s";


                setTimeout(() => {

                    if (
                        warningMsg &&
                        warningMsg.parentNode
                    ) {

                        warningMsg.parentNode.removeChild(
                            warningMsg
                        );
                    }

                }, 500);
            }

        }, 2000);


        if (warningTimeout)
            clearTimeout(
                warningTimeout
            );


        warningTimeout =
            setTimeout(() => {

                warningIndicator.style.display =
                    "none";

                cameraContainer.style.border =
                    "none";

                cameraContainer.style.animation =
                    "";

                cameraContainer.style.boxShadow =
                    "0 10px 40px rgba(0,0,0,0.3), 0 0 0 2px rgba(255,255,255,0.1) inset";

                recordingIndicator.style.background =
                    "rgba(76, 175, 80, 0.9)";

                greenDot.style.background =
                    "#4caf50";

                recordingText.innerText =
                    "TRACKING";

            }, 2000);
    }


    let previousFrameData = null;
    let lookingAwayCounter = 0;
    let frameAnalysisInterval = null;


    function analyzeEyeMovement() {

        if (!video.videoWidth ||
            video.readyState !== 4
        ) return;


        canvas.width =
            video.videoWidth;

        canvas.height =
            video.videoHeight;


        const ctx =
            canvas.getContext('2d');


        ctx.drawImage(
            video,
            0,
            0,
            canvas.width,
            canvas.height
        );


        const currentImageData =
            ctx.getImageData(
                0,
                0,
                canvas.width,
                canvas.height
            );


        if (previousFrameData) {

            let motionAmount = 0;

            let motionThreshold = 30;


            for (
                let i = 0; i <
                currentImageData.data.length; i += 4
            ) {

                const rDiff =
                    Math.abs(
                        currentImageData.data[i] -
                        previousFrameData.data[i]
                    );


                const gDiff =
                    Math.abs(
                        currentImageData.data[i + 1] -
                        previousFrameData.data[i + 1]
                    );


                const bDiff =
                    Math.abs(
                        currentImageData.data[i + 2] -
                        previousFrameData.data[i + 2]
                    );


                const avgDiff =
                    (
                        rDiff +
                        gDiff +
                        bDiff
                    ) / 3;


                if (
                    avgDiff >
                    motionThreshold
                ) {

                    motionAmount++;
                }
            }


            const totalPixels =
                canvas.width *
                canvas.height;


            const motionPercentage =
                (
                    motionAmount /
                    totalPixels
                ) * 100;


            ctx.fillStyle =
                'rgba(255, 0, 0, 0.3)';


            if (
                motionPercentage >
                25
            ) {

                lookingAwayCounter++;


                if (
                    lookingAwayCounter >
                    3
                ) {

                    triggerWarning(
                        "Don't look away! Stay focused on your exam"
                    );

                    lookingAwayCounter =
                        0;
                }


                ctx.fillStyle =
                    'rgba(255, 0, 0, 0.2)';

                ctx.fillRect(
                    0,
                    0,
                    canvas.width,
                    canvas.height
                );


                ctx.font =
                    "20px Arial";

                ctx.fillStyle =
                    "red";

                ctx.shadowBlur =
                    0;

                ctx.fillText(
                    "⚠️ MOVEMENT DETECTED",
                    20,
                    50
                );

            } else if (
                motionPercentage >
                15
            ) {

                lookingAwayCounter =
                    Math.max(
                        0,
                        lookingAwayCounter - 1
                    );


                ctx.fillStyle =
                    'rgba(255, 255, 0, 0.1)';

                ctx.fillRect(
                    0,
                    0,
                    canvas.width,
                    canvas.height
                );


                ctx.beginPath();

                ctx.arc(
                    canvas.width / 2,
                    canvas.height / 2,
                    50,
                    0,
                    2 * Math.PI
                );

                ctx.strokeStyle =
                    "yellow";

                ctx.lineWidth =
                    2;

                ctx.stroke();

            } else {

                lookingAwayCounter =
                    Math.max(
                        0,
                        lookingAwayCounter - 0.5
                    );


                ctx.beginPath();

                ctx.arc(
                    canvas.width / 2,
                    canvas.height / 2,
                    60,
                    0,
                    2 * Math.PI
                );

                ctx.strokeStyle =
                    "green";

                ctx.lineWidth =
                    2;

                ctx.stroke();


                ctx.font =
                    "14px Arial";

                ctx.fillStyle =
                    "green";

                ctx.fillText(
                    "✓ EYES FOCUSED",
                    canvas.width - 120,
                    30
                );
            }


            ctx.strokeStyle =
                "rgba(255, 255, 255, 0.5)";

            ctx.lineWidth =
                1;

            ctx.strokeRect(
                50,
                50,
                canvas.width - 100,
                canvas.height - 100
            );


            ctx.beginPath();

            ctx.arc(
                canvas.width / 2,
                canvas.height / 2,
                5,
                0,
                2 * Math.PI
            );

            ctx.fillStyle =
                "rgba(255, 255, 255, 0.8)";

            ctx.fill();

        } else {

            ctx.strokeStyle =
                "green";

            ctx.lineWidth =
                2;

            ctx.strokeRect(
                50,
                50,
                canvas.width - 100,
                canvas.height - 100
            );

            ctx.font =
                "16px Arial";

            ctx.fillStyle =
                "white";

            ctx.fillText(
                "Position your face in the center",
                canvas.width / 2 - 120,
                40
            );
        }


        previousFrameData =
            currentImageData;
    }


    function startFrameAnalysis() {

        if (frameAnalysisInterval)
            clearInterval(
                frameAnalysisInterval
            );

        frameAnalysisInterval =
            setInterval(
                analyzeEyeMovement,
                500
            );
    }


    if (
        navigator.mediaDevices &&
        navigator.mediaDevices.getUserMedia
    ) {

        navigator.mediaDevices.getUserMedia({
            video: true
        })

        .then(function(stream) {

            video.srcObject =
                stream;


            video.onloadedmetadata =
                () => {

                    video.play();

                    startFrameAnalysis();
                };

        })

        .catch(function(error) {

            console.error(
                "Camera error:",
                error
            );


            videoWrapper.style.background =
                "linear-gradient(135deg, #667eea 0%, #764ba2 100%)";

            videoWrapper.style.display =
                "flex";

            videoWrapper.style.alignItems =
                "center";

            videoWrapper.style.justifyContent =
                "center";


            const errorMsg =
                document.createElement("div");


            errorMsg.style.cssText = `
          color: white;
          text-align: center;
          font-family: 'Segoe UI', sans-serif;
          padding: 20px;
        `;


            errorMsg.innerHTML =
                "⚠️ Camera access denied<br><small>Camera is required for exam monitoring</small>";


            videoWrapper.appendChild(
                errorMsg
            );


            recordingIndicator.style.background =
                "rgba(220, 53, 69, 0.9)";

            recordingText.innerText =
                "NO CAMERA";
        });

    } else {

        videoWrapper.style.background =
            "linear-gradient(135deg, #667eea 0%, #764ba2 100%)";

        videoWrapper.style.display =
            "flex";

        videoWrapper.style.alignItems =
            "center";

        videoWrapper.style.justifyContent =
            "center";


        const errorMsg =
            document.createElement("div");


        errorMsg.style.cssText = `
      color: white;
      text-align: center;
      font-family: 'Segoe UI', sans-serif;
      padding: 20px;
    `;


        errorMsg.innerHTML =
            "📷 Camera not supported<br><small>Your browser doesn't support camera access</small>";


        videoWrapper.appendChild(
            errorMsg
        );
    }


    // Make camera draggable

    let isDragging = false;

    let currentX;
    let currentY;

    let initialX;
    let initialY;

    let xOffset = 0;
    let yOffset = 0;

    let isResizing = false;


    cameraContainer.addEventListener(
        "mousedown",
        dragStart
    );

    document.addEventListener(
        "mousemove",
        drag
    );

    document.addEventListener(
        "mouseup",
        dragEnd
    );


    function dragStart(e) {

        if (
            e.target === minimizeBtn ||
            e.target === closeBtn ||
            e.target.parentElement === buttonsContainer ||
            isResizing
        ) return;


        initialX =
            e.clientX - xOffset;

        initialY =
            e.clientY - yOffset;


        if (
            e.target === cameraContainer ||
            cameraContainer.contains(e.target)
        ) {

            isDragging = true;

            cameraContainer.style.cursor =
                "grabbing";

            cameraContainer.style.opacity =
                "0.95";
        }
    }


    function drag(e) {

        if (isDragging) {

            e.preventDefault();


            currentX =
                e.clientX - initialX;

            currentY =
                e.clientY - initialY;


            xOffset =
                currentX;

            yOffset =
                currentY;


            const maxX =
                window.innerWidth -
                cameraContainer.offsetWidth;

            const maxY =
                window.innerHeight -
                cameraContainer.offsetHeight;


            currentX =
                Math.min(
                    Math.max(0, currentX),
                    maxX
                );


            currentY =
                Math.min(
                    Math.max(0, currentY),
                    maxY
                );


            cameraContainer.style.left =
                `${currentX}px`;

            cameraContainer.style.top =
                `${currentY}px`;

            cameraContainer.style.right =
                "auto";

            cameraContainer.style.bottom =
                "auto";

            cameraContainer.style.transform =
                "scale(1.02)";
        }
    }


    function dragEnd(e) {

        isDragging = false;

        cameraContainer.style.cursor =
            "move";

        cameraContainer.style.opacity =
            "1";

        cameraContainer.style.transform =
            "scale(1)";
    }


    // Minimize functionality

    let isMinimized = false;

    let originalSize = {
        width: "350px",
        height: "260px"
    };


    minimizeBtn.addEventListener(
        "click",
        function(e) {

            e.stopPropagation();


            if (!isMinimized) {

                originalSize = {

                    width: cameraContainer.style.width,

                    height: cameraContainer.style.height
                };


                cameraContainer.style.width =
                    "180px";

                cameraContainer.style.height =
                    "45px";

                videoWrapper.style.opacity =
                    "0";

                recordingIndicator.style.opacity =
                    "0";

                minimizeBtn.innerHTML =
                    "+";

                isMinimized =
                    true;

            } else {

                cameraContainer.style.width =
                    originalSize.width;

                cameraContainer.style.height =
                    originalSize.height;

                videoWrapper.style.opacity =
                    "1";

                recordingIndicator.style.opacity =
                    "1";

                minimizeBtn.innerHTML =
                    "−";

                isMinimized =
                    false;
            }
        }
    );


    // Close functionality

    closeBtn.addEventListener(
        "click",
        function(e) {

            e.stopPropagation();


            if (video.srcObject) {

                const tracks =
                    video.srcObject.getTracks();

                tracks.forEach(
                    track => track.stop()
                );
            }


            if (frameAnalysisInterval) {

                clearInterval(
                    frameAnalysisInterval
                );
            }


            cameraContainer.remove();


            triggerWarning(
                "⚠️ Camera monitoring stopped! This violation has been recorded ⚠️"
            );
        }
    );


    // Add resize handle

    const resizeHandle =
        document.createElement("div");


    resizeHandle.style.cssText = `
    position: absolute;
    bottom: 0;
    right: 0;
    width: 20px;
    height: 20px;
    background: linear-gradient(135deg, transparent 50%, rgba(255,255,255,0.3) 50%);
    cursor: nw-resize;
    border-radius: 0 0 15px 0;
    z-index: 10002;
  `;


    cameraContainer.appendChild(
        resizeHandle
    );


    let startWidth;
    let startHeight;
    let startX;
    let startY;


    resizeHandle.addEventListener(
        "mousedown",
        function(e) {

            isResizing = true;

            startWidth =
                cameraContainer.offsetWidth;

            startHeight =
                cameraContainer.offsetHeight;

            startX =
                e.clientX;

            startY =
                e.clientY;

            e.preventDefault();

            e.stopPropagation();
        }
    );


    document.addEventListener(
        "mousemove",
        function(e) {

            if (isResizing) {

                const newWidth =
                    startWidth +
                    (
                        e.clientX -
                        startX
                    );


                const newHeight =
                    startHeight +
                    (
                        e.clientY -
                        startY
                    );


                const constrainedWidth =
                    Math.min(
                        Math.max(
                            200,
                            newWidth
                        ),
                        700
                    );


                const constrainedHeight =
                    Math.min(
                        Math.max(
                            150,
                            newHeight
                        ),
                        500
                    );


                cameraContainer.style.width =
                    `${constrainedWidth}px`;

                cameraContainer.style.height =
                    `${constrainedHeight}px`;

                videoWrapper.style.height =
                    `calc(100% - 35px)`;
            }
        }
    );


    document.addEventListener(
        "mouseup",
        function(e) {

            isResizing = false;
        }
    );


    resizeHandle.onmouseover = () => {

        resizeHandle.style.background =
            "linear-gradient(135deg, transparent 50%, rgba(255,255,255,0.6) 50%)";
    };


    resizeHandle.onmouseout = () => {

        resizeHandle.style.background =
            "linear-gradient(135deg, transparent 50%, rgba(255,255,255,0.3) 50%)";
    };
}


// ---------------- SAVE ANSWER ----------------

function saveAns(i, val) {

    answers[i] = val;


    // 🔥 MARK BUTTON GREEN (ATTEMPTED)

    let btns =
        document.getElementsByClassName(
            "q-btn"
        );


    btns[i].style.background =
        "#fa0909";

    btns[i].style.color =
        "white";
}


// ---------------- TIMER WITH VOICE ALERTS ----------------

function startTimer() {

    let t =
        setInterval(() => {

            time--;


            let minutes =
                Math.floor(
                    time / 60
                );

            let seconds =
                time % 60;


            document.getElementById(
                    "timer"
                ).innerText =
                `${minutes}:${seconds < 10 ? '0' + seconds : seconds}`;


            // 🔥 VOICE ALERT: 5 minutes remaining

            if (
                time === 300 &&
                !voiceAlertTriggered5Min
            ) {

                speakMessage(
                    "Attention! Only 5 minutes remaining. Please complete your exam quickly."
                );

                voiceAlertTriggered5Min =
                    true;
            }


            // 🔥 VOICE ALERT: 1 minute remaining

            if (
                time === 60 &&
                !voiceAlertTriggered1Min
            ) {

                speakMessage(
                    "Just one minute left! Hurry up and finish your exam."
                );

                voiceAlertTriggered1Min =
                    true;
            }


            if (time <= 0) {

                clearInterval(t);


                speakMessage(
                    "Time's up! Submitting your exam now."
                );


                setTimeout(() => {

                    submitExam();

                }, 1000);
            }

        }, 1000);
}


// SUBMIT

function submitExam() {

    localStorage.setItem(
        "answers",
        JSON.stringify(answers)
    );

    localStorage.setItem(
        "questions",
        JSON.stringify(selected)
    );

    window.location =
        "result.html";
}


// ---------------- RESULT TIMER ----------------

let count = 300; // time is 5 minutes that is 300 seconds

let timerInterval = null;


function startResultTimer() {

    createProgressBarInTimerBox();


    const progressFill =
        document.getElementById(
            "progressFill"
        );


    if (progressFill) {

        progressFill.style.width =
            "100%";

        progressFill.style.transition =
            "width 1s linear";
    }


    if (timerInterval)
        clearInterval(
            timerInterval
        );


    timerInterval =
        setInterval(() => {

            count--;


            let minutes =
                Math.floor(
                    count / 60
                );

            let seconds =
                count % 60;


            let formattedTime =
                `${minutes}:${seconds < 10 ? '0' + seconds : seconds}`;


            document.getElementById(
                    "count"
                ).innerText =
                formattedTime;


            const progressPercentage =
                (count / 600) * 100;


            if (progressFill) {

                progressFill.style.width =
                    `${progressPercentage}%`;


                if (count <= 60) {

                    progressFill.style.background =
                        "#ff4757";

                } else if (count <= 180) {

                    progressFill.style.background =
                        "#ffa502";

                } else {

                    progressFill.style.background =
                        "#00e676";
                }
            }


            if (count <= 0) {

                clearInterval(
                    timerInterval
                );

                document.getElementById(
                        "count"
                    ).innerText =
                    "0:00";

                showResult();
            }

        }, 1000);
}


// Function to create progress bar inside timer box

function createProgressBarInTimerBox() {

    if (
        document.getElementById(
            "progressBarContainer"
        )
    ) return;


    const timerBox =
        document.querySelector(
            '.timer-box'
        );


    if (!timerBox) return;


    const progressContainer =
        document.createElement("div");


    progressContainer.id =
        "progressBarContainer";


    progressContainer.style.cssText = `
    margin-top: 15px;
    width: 100%;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 10px;
    overflow: hidden;
  `;


    const progressFill =
        document.createElement("div");


    progressFill.id =
        "progressFill";


    progressFill.style.cssText = `
    width: 100%;
    height: 6px;
    background: #00e676;
    transition: width 1s linear;
    border-radius: 10px;
  `;


    progressContainer.appendChild(
        progressFill
    );


    timerBox.appendChild(
        progressContainer
    );
}


// ============================================================
// SHOW RESULT
// ============================================================

function showResult() {

    // Clear timer interval if running

    if (timerInterval)
        clearInterval(
            timerInterval
        );


    let ans =
        JSON.parse(
            localStorage.getItem(
                "answers"
            )
        );


    let qs =
        JSON.parse(
            localStorage.getItem(
                "questions"
            )
        );


    // ========================================================
    // MARKING SYSTEM
    // EACH CORRECT ANSWER = 0.5 MARK
    // ========================================================

    let score = 0;


    let html = "";


    qs.forEach((q, i) => {

        if (ans[i] === q.correct) {

            // 0.5 MARK FOR EACH CORRECT ANSWER
            score += 0.5;


            html +=
                `<p style="color:green">${q.question} ✔</p>`;

        } else {

            html +=
                `<p style="color:red">${q.question} ❌ Correct: ${q.correct}</p>`;
        }

    });


    // ========================================================
    // FULL MARKS
    // 25 QUESTIONS × 0.5 = 12.5
    // ========================================================

    const fullMarks =
        qs.length * 0.5;


    html +=
        `<h3>Score: ${score.toFixed(1)}/${fullMarks.toFixed(1)}</h3>`;


    document.getElementById(
            "result"
        ).innerHTML =
        html;


    // 🔥 SHOW BUTTON AFTER RESULT

    document.getElementById(
            "pdfBtn"
        ).style.display =
        "inline-block";
}


// ============================================================
// PDF DOWNLOAD
// ============================================================


// ============================================================
// LOAD IMAGE FOR PDF
// ============================================================

function loadImageForPDF(src) {

    return new Promise(
        (resolve, reject) => {

            const img =
                new Image();


            img.onload =
                function() {

                    resolve(img);
                };


            img.onerror =
                function() {

                    console.error(
                        "Could not load image:",
                        src
                    );

                    reject(
                        new Error(
                            "Image failed to load: " +
                            src
                        )
                    );
                };


            img.src =
                src;
        }
    );
}


// ============================================================
// ADD IMAGE TO PDF
// ============================================================

async function addImageToPDF(
    doc,
    imagePath,
    y,
    maxWidth = 80,
    maxHeight = 50
) {

    try {

        const img =
            await loadImageForPDF(
                imagePath
            );


        let width =
            img.width;

        let height =
            img.height;


        const ratio =
            Math.min(
                maxWidth / width,
                maxHeight / height
            );


        width =
            width * ratio;

        height =
            height * ratio;


        if (
            y + height > 275
        ) {

            doc.addPage();

            y = 15;
        }


        const x =
            (210 - width) / 2;


        let format =
            "JPEG";


        if (
            imagePath
            .toLowerCase()
            .endsWith(".png")
        ) {

            format =
                "PNG";
        }


        doc.addImage(
            img,
            format,
            x,
            y,
            width,
            height
        );


        return y +
            height +
            5;

    } catch (error) {

        console.error(error);


        doc.setTextColor(
            180,
            0,
            0
        );


        doc.setFontSize(8);


        doc.text(
            "[Image could not be loaded: " +
            imagePath +
            "]",
            10,
            y
        );


        return y + 8;
    }
}


// ============================================================
// DOWNLOAD PDF
// ============================================================

async function downloadPDF() {

    const { jsPDF } =
    window.jspdf || {};


    if (!jsPDF) {

        alert(
            "PDF library missing!"
        );

        return;
    }


    const qs =
        JSON.parse(
            localStorage.getItem(
                "questions"
            )
        ) || [];


    const ans =
        JSON.parse(
            localStorage.getItem(
                "answers"
            )
        ) || {};


    const student =
        localStorage.getItem(
            "student"
        ) ||
        "Unknown Student";


    const section =
        localStorage.getItem(
            "studentSection"
        ) ||
        "Not Assigned";


    // ========================================================
    // CREATE PDF
    // ========================================================

    let doc =
        new jsPDF();


    let y =
        15;


    // ========================================================
    // HEADER
    // ========================================================

    doc.setFillColor(
        15,
        32,
        39
    );


    doc.rect(
        0,
        0,
        210,
        40,
        "F"
    );


    // SCHOOL LOGO

    try {

        const logo =
            await loadImageForPDF(
                "images/schoolLogo.jpg"
            );


        doc.addImage(
            logo,
            "JPEG",
            10,
            6,
            25,
            25
        );

    } catch (e) {

        console.log(
            "Logo could not be loaded."
        );
    }


    doc.setTextColor(
        255,
        255,
        255
    );


    doc.setFontSize(
        15
    );


    doc.text(
        "BRIGHT FUTURE SCHOOL",
        45,
        15
    );


    doc.setFontSize(
        10
    );


    doc.text(
        "Satdobato, Lalitpur, Nepal",
        45,
        22
    );


    doc.setFontSize(
        12
    );


    doc.text(
        "MCQ Examination Result Report",
        45,
        32
    );


    y =
        50;


    // ========================================================
    // STUDENT INFORMATION
    // ========================================================

    doc.setTextColor(
        200,
        0,
        0
    );


    doc.setFontSize(
        12
    );


    doc.text(
        `Student: ${student}`,
        10,
        y
    );


    y +=
        7;


    doc.setTextColor(
        0,
        0,
        0
    );


    doc.setFontSize(
        10
    );


    doc.text(
        `Class: 2`,
        10,
        y
    );


    y +=
        5;


    doc.text(
        `Section: ${section}`,
        10,
        y
    );


    y +=
        5;


    doc.text(
        `Exam Type: MCQ`,
        10,
        y
    );


    y +=
        5;


    y +=
        8;


    doc.line(
        10,
        y,
        200,
        y
    );


    y +=
        8;


    // ========================================================
    // QUESTION LABELS
    // ========================================================

    const labels = [
        "a)",
        "b)",
        "c)",
        "d)"
    ];


    // ========================================================
    // QUESTIONS
    // ========================================================

    for (
        let i = 0; i < qs.length; i++
    ) {

        const q =
            qs[i];


        // ----------------------------------------------------
        // PAGE CHECK
        // ----------------------------------------------------

        if (y > 250) {

            doc.addPage();

            y = 15;
        }


        // ----------------------------------------------------
        // QUESTION TEXT
        // ----------------------------------------------------

        doc.setTextColor(
            0,
            0,
            0
        );


        doc.setFontSize(
            10
        );


        const questionText =
            `Q${i + 1}. ${q.question}`;


        const questionLines =
            doc.splitTextToSize(
                questionText,
                185
            );


        doc.text(
            questionLines,
            10,
            y
        );


        y +=
            questionLines.length *
            5 +
            3;


        // ----------------------------------------------------
        // QUESTION IMAGE
        // ----------------------------------------------------

        if (q.image) {

            y =
                await addImageToPDF(
                    doc,
                    q.image,
                    y,
                    100,
                    70
                );
        }


        // ----------------------------------------------------
        // MULTIPLE QUESTION IMAGES
        // ----------------------------------------------------

        if (
            q.images &&
            Array.isArray(q.images)
        ) {

            for (
                const imagePath of q.images
            ) {

                y =
                    await addImageToPDF(
                        doc,
                        imagePath,
                        y,
                        100,
                        70
                    );
            }
        }


        // ----------------------------------------------------
        // USER ANSWER
        // ----------------------------------------------------

        const userAns =
            ans[i];


        // ----------------------------------------------------
        // OPTIONS
        // ----------------------------------------------------

        for (
            let index = 0; index < q.options.length; index++
        ) {

            let opt =
                q.options[index];


            let optText =
                "";

            let optImage =
                null;


            if (
                typeof opt ===
                "string"
            ) {

                optText =
                    opt;

            } else if (
                opt &&
                typeof opt ===
                "object"
            ) {

                optText =
                    opt.text ||
                    "";

                optImage =
                    opt.image ||
                    null;
            }


            // -------------------------------------------------
            // PAGE CHECK
            // -------------------------------------------------

            if (y > 260) {

                doc.addPage();

                y = 15;
            }


            // -------------------------------------------------
            // CORRECT / USER ANSWER
            // -------------------------------------------------

            let isCorrect =
                optText ===
                q.correct;


            let isUser =
                optText ===
                userAns;


            let statusText =
                "";


            // -------------------------------------------------
            // ANSWER COLORS
            // -------------------------------------------------

            doc.setTextColor(
                0,
                0,
                0
            );


            // USER ANSWER IS CORRECT

            if (
                userAns ===
                q.correct
            ) {

                if (isCorrect) {

                    doc.setFillColor(
                        210,
                        255,
                        210
                    );


                    doc.rect(
                        10,
                        y - 4,
                        180,
                        6,
                        "F"
                    );


                    doc.setTextColor(
                        0,
                        120,
                        0
                    );


                    statusText =
                        "OK";
                }

            }

            // USER ANSWER IS WRONG
            else if (
                userAns &&
                userAns !==
                q.correct
            ) {

                // User's wrong answer

                if (isUser) {

                    doc.setFillColor(
                        255,
                        200,
                        200
                    );


                    doc.rect(
                        10,
                        y - 4,
                        180,
                        6,
                        "F"
                    );


                    doc.setTextColor(
                        200,
                        0,
                        0
                    );


                    statusText =
                        "X";
                }


                // Correct answer
                else if (isCorrect) {

                    doc.setFillColor(
                        210,
                        255,
                        210
                    );


                    doc.rect(
                        10,
                        y - 4,
                        180,
                        6,
                        "F"
                    );


                    doc.setTextColor(
                        0,
                        120,
                        0
                    );


                    statusText =
                        "OK";
                }
            }


            // -------------------------------------------------
            // OPTION TEXT
            // -------------------------------------------------

            const optionLabel =
                labels[index] ||
                "";


            const optionFullText =
                `${optionLabel} ${optText}`;


            const optionLines =
                doc.splitTextToSize(
                    optionFullText,
                    165
                );


            doc.text(
                optionLines,
                12,
                y
            );


            // -------------------------------------------------
            // RIGHT SIDE MARK
            // -------------------------------------------------

            if (
                statusText !== ""
            ) {

                doc.setTextColor(

                    statusText ===
                    "OK" ?
                    0 :
                    200,

                    statusText ===
                    "OK" ?
                    120 :
                    0,

                    0
                );


                doc.text(
                    statusText,
                    185,
                    y
                );
            }


            y +=
                optionLines.length *
                5 +
                2;


            // -------------------------------------------------
            // OPTION IMAGE
            // -------------------------------------------------

            if (optImage) {

                y =
                    await addImageToPDF(
                        doc,
                        optImage,
                        y,
                        70,
                        50
                    );
            }


            y +=
                3;
        }


        // Space after question

        y +=
            3;
    }


    // ========================================================
    // FINAL SCORE
    // ========================================================

    let score =
        0;


    qs.forEach(
        (q, i) => {

            if (
                ans[i] ===
                q.correct
            ) {

                // 0.5 MARK FOR EACH CORRECT ANSWER
                score +=
                    0.5;
            }
        }
    );


    // ========================================================
    // FULL MARKS
    // ========================================================

    const fullMarks =
        qs.length * 0.5;


    if (y > 250) {

        doc.addPage();

        y = 20;
    }


    y +=
        8;


    doc.setDrawColor(
        0
    );


    doc.line(
        10,
        y,
        200,
        y
    );


    y +=
        10;


    doc.setFontSize(
        12
    );


    doc.setTextColor(
        0,
        0,
        120
    );


    // ========================================================
    // 0.5 MARK SYSTEM
    // ========================================================

    doc.text(
        `FINAL SCORE: ${score.toFixed(1)} / ${fullMarks.toFixed(1)}`,
        10,
        y
    );


    // ========================================================
    // EXTRA SPACE
    // ========================================================

    y +=
        25;


    // ========================================================
    // FOOTER PAGE CHECK
    // ========================================================

    if (y > 240) {

        doc.addPage();

        y = 20;
    }


    doc.setDrawColor(
        0
    );


    doc.line(
        10,
        y,
        200,
        y
    );


    y +=
        10;


    doc.setFontSize(
        10
    );


    // ========================================================
    // TEACHER
    // ========================================================

    doc.setTextColor(
        200,
        0,
        0
    );


    doc.setFont(
        undefined,
        "bold"
    );


    doc.text(
        "Verified By:",
        10,
        y
    );


    doc.setTextColor(
        0,
        120,
        0
    );


    doc.setFont(
        undefined,
        "normal"
    );


    doc.text(
        "Teacher: Bishal Danuwar",
        10,
        y + 6
    );


    doc.text(
        "Phone: 9863238887",
        10,
        y + 12
    );


    // ========================================================
    // PRINCIPAL
    // ========================================================

    doc.setTextColor(
        200,
        0,
        0
    );


    doc.setFont(
        undefined,
        "bold"
    );


    doc.text(
        "Verified By:",
        120,
        y
    );


    doc.setTextColor(
        0,
        0,
        150
    );


    doc.setFont(
        undefined,
        "normal"
    );


    doc.text(
        "Principal: Kishor Adhikari",
        120,
        y + 6
    );


    doc.text(
        "Phone: 9851153746",
        120,
        y + 12
    );


    // ========================================================
    // SAVE PDF
    // ========================================================

    const safeName =
        student.replace(
            /\s+/g,
            "_"
        );


    doc.save(
        `${safeName}_[${section}]_MCQ_Result.pdf`
    );
}