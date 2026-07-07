import { FaRobot, FaHeartbeat, FaHome, FaDesktop, FaHelicopter, FaEye } from 'react-icons/fa';

const projects = [
  {
    title: 'Holonomic Robot',
    Icon: FaRobot,
    description:
      'Three-wheeled omnidirectional robot utilizing kiwi drive kinematics for full-range motion control. Wirelessly operated via a Nintendo Nunchuck controller over Bluetooth.',
    repoUrl: 'https://github.com/arafdy/holonomicrorobot',
    delay: 0,
  },
  {
    title: 'IoT ECG Monitor',
    Icon: FaHeartbeat,
    description:
      'Real-time electrocardiogram monitoring system built with MQTT messaging protocol. Streams live ECG data to a web dashboard, enabling remote patient monitoring for healthcare providers.',
    repoUrl: 'https://github.com/arafdy/esp32_ad8232',
    delay: 100,
  },
  {
    title: 'MQTT Smart Home',
    Icon: FaHome,
    description:
      'Home automation system leveraging MQTT as the messaging protocol to achieve low-latency device control and seamless inter-device communication.',
    repoUrl: null,
    delay: 200,
  },
  {
    title: 'Smart Power Meter',
    Icon: FaDesktop,
    description:
      'IoT-enabled power monitoring device with a real-time dashboard for tracking voltage, power consumption, and electricity costs. Designed for on-grid solar installations to measure energy savings.',
    repoUrl: null,
    delay: 300,
  },
  {
    title: 'Ultra Long Range Drone',
    Icon: FaHelicopter,
    description:
      '4G-connected drone system that eliminates traditional range limitations by utilizing cellular data networks for telemetry and control, enabling extended-range autonomous flights.',
    repoUrl: null,
    delay: 400,
  },
  {
    title: 'Face Recognition System',
    Icon: FaEye,
    description:
      'Computer vision application implementing K-Nearest Neighbors (KNN) algorithm for facial recognition. Applicable to attendance tracking, access control, and security systems.',
    repoUrl: null,
    delay: 500,
  },
];

export default projects;
