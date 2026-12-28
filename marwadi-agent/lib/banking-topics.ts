export type CulturalTopicCard = {
  id: 'deposit' | 'pension';
  title: string;
  imageSrc: string;
  imageAlt: string;
};

export const VISUAL_TOPIC_CARDS: readonly CulturalTopicCard[] = [
  {
    id: 'deposit',
    title: 'पैसा जमा कराणो',
    imageSrc: '/images/deposit-money.jpg',
    imageAlt: 'ग्रामीण बैंक काउंटर पर पैसा जमा कराते हुए मारवाड़ी ग्राहक',
  },
  {
    id: 'pension',
    title: 'पेंशन री मदद',
    imageSrc: '/images/pension-elder.jpg',
    imageAlt: 'बैंक पासबुक के साथ मुस्कुराते हुए मारवाड़ी बुजुर्ग दंपति',
  },
] as const;
