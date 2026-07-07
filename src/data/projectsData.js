import { FaRobot, FaHeartbeat, FaHome, FaDesktop, FaHelicopter, FaEye } from 'react-icons/fa';

const projects = [
  {
    title: 'Holonomic Robot',
    Icon: FaRobot,
    description:
      'A holonomic robot with 3 omni wheels using kiwi drive kinematic system, making robot movements more flexible and also controlled using nunchuck Nintendo connected via Bluetooth.',
    repoUrl: 'https://github.com/arafdy/holonomicrorobot',
    delay: 0,
  },
  {
    title: 'IOT ECG',
    Icon: FaHeartbeat,
    description:
      'An electrocardiogram with MQTT messaging protocol. ECG data will plot graph to dashboard in realtime, so user or doctor can monitor patient anywhere and anytime.',
    repoUrl: 'https://github.com/arafdy/esp32_ad8232',
    delay: 100,
  },
  {
    title: 'MQTT Smart Home',
    Icon: FaHome,
    description:
      'A smart home using MQTT as messaging protocol so this system has a small latency to control the house.',
    repoUrl: null,
    delay: 200,
  },
  {
    title: 'Smart Power Meter',
    Icon: FaDesktop,
    description:
      'Power meter with dashboard can calculate power, voltage, and the cost of electricity. This device is usually used on on-grid solar systems so we can monitor and see how much saving we made.',
    repoUrl: null,
    delay: 300,
  },
  {
    title: 'Ultra Long Range Drone',
    Icon: FaHelicopter,
    description:
      'Drones that are connected to the 4G data so that they can fly anywhere while getting data signals.',
    repoUrl: null,
    delay: 400,
  },
  {
    title: 'Simple Face Recognition',
    Icon: FaEye,
    description:
      'A python script that can recognize human faces with KNN algorithm. Usually used for attendance, security door, etc.',
    repoUrl: null,
    delay: 500,
  },
];

export default projects;
