export const name = 'YOLO Rent a Boat';
export const phone = '+306942036302';
export const email = 'yolorentaboat@gmail.com';
export const instagram = 'https://www.instagram.com/yolorentaboat/';
export const facebook = 'https://www.facebook.com/yolorentaboat/';
export const directions =
  'https://www.google.com/maps/search/?api=1&query=Yolo+Rent+a+Boat+Vourvourou';

export const whatsapp = (message: string) =>
  `https://wa.me/${phone.slice(1)}?text=${encodeURIComponent(message)}`;
