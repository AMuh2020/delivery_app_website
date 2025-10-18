import Image from 'next/image';

export default function AppleDownload() {
  return (
    <Image
        src="/images/badges/Download_on_the_App_Store_Badge_US-UK_RGB_blk_092917.svg" // Replace with your badge image
        alt="Download on the App Store"
        width={160}
        height={56}
        className=" h-auto object-contain cursor-pointer hover:opacity-90 transition-opacity"
        onClick={() => window.open('https://apps.apple.com/app/gbewa-delivery/id6748753801', '_blank')}
    />
    )
}