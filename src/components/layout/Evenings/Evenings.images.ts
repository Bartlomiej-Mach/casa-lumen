import terrace from '~/assets/images/evenings/terrace.webp';
import { getImageSource } from '~/utils/image';

export const getEveningsPhoto = () =>
  getImageSource([{ src: terrace, widths: [640, 864, 1280, 1728], sizes: 'max(100vw, 113vh)' }]);
