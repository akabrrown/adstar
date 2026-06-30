declare module 'next' {
  export type Metadata = any;
}
declare module 'next/font/google';
declare module 'next/head';
declare module 'next/navigation';
declare module 'next/image';

declare module '../components/layout/Footer' {
  import { FC } from 'react';
  const Footer: FC;
  export default Footer;
}
