const playNotification = () => {
  const audio = new Audio('/send-pop.mp3');
  audio.volume = 0.5;

  audio.play().catch((error) => {
     console.log('Notification sound blocked:', error);
  })
}

export default playNotification;
