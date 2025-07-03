import React from "react";

interface InfoArticleProps {
  platform?: "instagram" | "youtube";
}

const InfoArticle: React.FC<InfoArticleProps> = ({ platform = "instagram" }) => {
  if (platform === "instagram") {
    return (
      <section className="mt-8 max-w-5xl mx-auto px-4">
        <div className="section-text">
          <div className="section-text__card">
            <picture className="w-full md:w-1/3 flex-shrink-0">
              <source
                type="image/webp"
                srcSet="https://www.dexerto.com/cdn-image/wp-content/uploads/2022/07/28/PhoneInstagram.jpg?width=1200&quality=60&format=auto"
              />
              <img
                src="https://www.dexerto.com/cdn-image/wp-content/uploads/2022/07/28/PhoneInstagram.jpg?width=1200&quality=60&format=auto"
                alt="Instagram Reels Download"
                className="w-full h-64 md:h-full object-cover rounded-l-lg"
              />
            </picture>
            <div className="section-text__content">
              <h2>Instagram Reels Downloader</h2>
              <p>
                SaveNow is a web-based tool designed to assist you in
                downloading Reels from Instagram. SaveNow is built for
                simplicity across all devices, including mobile phones, tablets,
                and computers.
              </p>
            </div>
          </div>
        </div>

        <section className="section-instruction">
          <h2 className="section-instruction__title">
            How to download Instagram Reels?
          </h2>
          <p className="section-instruction__text">
            To download Reels from Instagram (IG, Insta), simply follow these
            three easy steps.
          </p>
          <ul className="section-instruction__list">
            <li className="flex flex-col items-center text-center">
              <div className="w-full h-48 mb-4 overflow-hidden rounded-lg shadow-md">
                <picture className="w-full h-full">
                  <source
                    type="image/webp"
                    srcSet="https://fastdl.app/images/instruction/copy.webp"
                  />
                  <img
                    src="https://fastdl.app/images/instruction/copy.webp"
                    loading="lazy"
                    alt="Copy the URL"
                    className="w-full h-full object-cover"
                  />
                </picture>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Copy the URL</h3>
                <p className="text-gray-600">
                  Launch the Instagram app or site, then copy the URL of the
                  Reel you want to download.
                </p>
              </div>
            </li>
            <li className="flex flex-col items-center text-center">
              <div className="w-full h-48 mb-4 overflow-hidden rounded-lg shadow-md">
                <picture className="w-full h-full">
                  <source type="image/webp" srcSet="/paste-the-link.png" />
                  <img
                    src="/paste-the-link.png"
                    loading="lazy"
                    alt="Paste the link"
                    className="w-full h-full object-cover"
                  />
                </picture>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Paste the link</h3>
                <p className="text-gray-600">
                  Return to the SaveNow webpage, insert the URL into the text
                  box, and hit the &quot;Download&quot; button.
                </p>
              </div>
            </li>
            <li className="flex flex-col items-center text-center">
              <div className="w-full h-48 mb-4 overflow-hidden rounded-lg shadow-md">
                <picture className="w-full h-full">
                  <source
                    type="image/webp"
                    srcSet="https://img.freepik.com/premium-vector/3d-download-button-hand-cursor-save-cloud-icon-hand-pointer-clicking-click-here-push-button_659151-1936.jpg"
                  />
                  <img
                    src="https://img.freepik.com/premium-vector/3d-download-button-hand-cursor-save-cloud-icon-hand-pointer-clicking-click-here-push-button_659151-1936.jpg"
                    loading="lazy"
                    alt="Download"
                    className="w-full h-full object-cover"
                  />
                </picture>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Download</h3>
                <p className="text-gray-600">
                  Quickly you will get the results with several quality options.
                  Download what fits your needs.
                </p>
              </div>
            </li>
          </ul>
        </section>

        <section className="section-benefits">
          <h2 className="section-benefits__title">
            Choose SaveNow for downloading Instagram Reels
          </h2>
          <p className="section-benefits__text">
            Downloading Reels from Instagram in just two clicks is possible
            without compromising on quality. Avoid using unreliable applications
            and appreciate the videos, even if they are of lower quality.
          </p>
          <ul className="section-benefits__list">
            <li>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="42"
                height="42"
                fill="none"
              >
                <g
                  stroke="#000"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="3.5"
                >
                  <path d="M36.75 26.25v7a3.5 3.5 0 0 1-3.5 3.5H8.75a3.5 3.5 0 0 1-3.5-3.5v-7M12.25 17.5 21 26.25l8.75-8.75M21 26.25v-21"></path>
                </g>
              </svg>
              <div>
                <h3>Fast download</h3>
                <p>
                  Our servers are optimized to provide you with the fastest
                  download speeds.
                </p>
              </div>
            </li>
            <li>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="42"
                height="42"
                fill="none"
              >
                <g
                  stroke="#000"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="3.5"
                >
                  <path d="M35 5.25H7a3.5 3.5 0 0 0-3.5 3.5v17.5a3.5 3.5 0 0 0 3.5 3.5h28a3.5 3.5 0 0 0 3.5-3.5V8.75a3.5 3.5 0 0 0-3.5-3.5ZM14 36.75h14M21 29.75v7"></path>
                </g>
              </svg>
              <div>
                <h3>Support for all devices</h3>
                <p>
                  Whether you&apos;re on a mobile, tablet, or desktop, SaveNow
                  has got you covered.
                </p>
              </div>
            </li>
            <li>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="42"
                height="42"
                fill="none"
              >
                <path
                  stroke="#000"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="3.5"
                  d="m12.25 19.25 7-15.75a5.25 5.25 0 0 1 5.25 5.25v7h9.905a3.5 3.5 0 0 1 3.5 4.025l-2.415 15.75a3.5 3.5 0 0 1-3.5 2.975H12.25m0-19.25V38.5m0-19.25H7a3.5 3.5 0 0 0-3.5 3.5V35A3.5 3.5 0 0 0 7 38.5h5.25"
                ></path>
              </svg>
              <div>
                <h3>High quality</h3>
                <p>
                  Download Instagram content in its original quality without any
                  loss.
                </p>
              </div>
            </li>
            <li>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="42"
                height="42"
                fill="none"
              >
                <path
                  stroke="#000"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="3.5"
                  d="M21 38.5s14-7 14-17.5V8.75L21 3.5 7 8.75V21c0 10.5 14 17.5 14 17.5Z"
                ></path>
              </svg>
              <div>
                <h3>Security</h3>
                <p>
                  We prioritize your privacy. No login required and all
                  downloads are processed securely.
                </p>
              </div>
            </li>
          </ul>
        </section>

        <section className="section-features">
          <h2 className="section-features__title">
            SaveNow Features for Reels
          </h2>
          <p className="section-features__text">
            With SaveNow, you can easily download your favorite Instagram Reels
            in high quality.
          </p>
          <ul className="section-features__list">
            <li className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
              <div>
                <h3 className="text-xl font-bold mb-3 text-gray-800">
                  Reels Downloader
                </h3>
                <p className="text-gray-600">
                  Reels is a new video format that clones the principle of
                  TikTok. Our Instagram Reels downloader can help you to save
                  your favorite Reels videos to watch them offline later.
                </p>
              </div>
            </li>
          </ul>
        </section>

        <section
          className="section-faq"
          itemScope
          itemType="https://schema.org/FAQPage"
        >
          <h2 className="section-faq__title">
            Frequently asked questions (FAQ)
          </h2>
          <p className="section-faq__text">
            This FAQ provides information on frequent questions or concerns
            about the SaveNow downloader. If you can&apos;t find the answer to
            your question, feel free to ask through email on our contact page.
          </p>
          <ul>
            <li
              itemScope
              itemProp="mainEntity"
              itemType="https://schema.org/Question"
            >
              <h3 itemProp="name">What is an Instagram Reels Downloader?</h3>
              <div
                itemScope
                itemProp="acceptedAnswer"
                itemType="https://schema.org/Answer"
              >
                <p itemProp="text">
                  It&apos;s an online tool (web application) that lets you
                  download Instagram Reels. In case you need to use it later
                  offline. The SaveNow Instagram downloader is the best tool for
                  downloading Reels from Instagram.
                </p>
              </div>
            </li>
            <li
              itemScope
              itemProp="mainEntity"
              itemType="https://schema.org/Question"
            >
              <h3 itemProp="name">
                What type of file formats does SaveNow support for downloading?
              </h3>
              <div
                itemScope
                itemProp="acceptedAnswer"
                itemType="https://schema.org/Answer"
              >
                <p itemProp="text">
                  The most convenient these days is the jpg file format for
                  downloading images. As for the videos, the .mp4 file format is
                  still considered the most popular worldwide, ensuring high
                  quality and a small video file size.
                </p>
              </div>
            </li>
            <li
              itemScope
              itemProp="mainEntity"
              itemType="https://schema.org/Question"
            >
              <h3 itemProp="name">
                Which devices can I use the SaveNow Downloader on?
              </h3>
              <div
                itemScope
                itemProp="acceptedAnswer"
                itemType="https://schema.org/Answer"
              >
                <p itemProp="text">
                  The SaveNow Downloader works seamlessly on any device equipped
                  with a browser. Whether you&apos;re using a mobile phone,
                  smartphone, tablet, notebook, laptop, or PC, you can access
                  SaveNow. It&apos;s compatible with operating systems such as
                  Mac OS, Windows, iOS, and Linux. The tool has been thoroughly
                  tested on multiple browsers including Chrome, Firefox, Opera,
                  Safari, and Chromium, supporting both desktop and mobile
                  versions.
                </p>
              </div>
            </li>
            <li
              itemScope
              itemProp="mainEntity"
              itemType="https://schema.org/Question"
            >
              <h3 itemProp="name">
                Are there any limits on the number of videos I can download?
              </h3>
              <div
                itemScope
                itemProp="acceptedAnswer"
                itemType="https://schema.org/Answer"
              >
                <p itemProp="text">
                  No! You can download as many Reels as you wish.
                </p>
              </div>
            </li>
            <li
              itemScope
              itemProp="mainEntity"
              itemType="https://schema.org/Question"
            >
              <h3 itemProp="name">
                Can I save other than video content on this site?
              </h3>
              <div
                itemScope
                itemProp="acceptedAnswer"
                itemType="https://schema.org/Answer"
              >
                <p itemProp="text">
                  Currently, SaveNow only supports downloading Instagram Reels.
                  Other sources or media types are not supported.
                </p>
              </div>
            </li>
            <li
              itemScope
              itemProp="mainEntity"
              itemType="https://schema.org/Question"
            >
              <h3 itemProp="name">How to Download Instagram Reels Online?</h3>
              <div
                itemScope
                itemProp="acceptedAnswer"
                itemType="https://schema.org/Answer"
              >
                <ol itemProp="text">
                  <li>
                    <p>Copy an Instagram Reel URL</p>
                  </li>
                  <li>
                    <p>
                      Go back to SaveNow and paste it into the field, and press
                      Download
                    </p>
                  </li>
                  <li>
                    <p>
                      Shortly, you will see the results, pick the quality you
                      need, and download.
                    </p>
                  </li>
                </ol>
              </div>
            </li>
            <li
              itemScope
              itemProp="mainEntity"
              itemType="https://schema.org/Question"
            >
              <h3 itemProp="name">Can I Download Reels from Any User?</h3>
              <div
                itemScope
                itemProp="acceptedAnswer"
                itemType="https://schema.org/Answer"
              >
                <p itemProp="text">
                  Yes! But only from public accounts. We respect the user&apos;s
                  privacy/copyright. Downloading private Reels through SaveNow
                  is not available and will not be. But we are working on a new
                  browser extension for desktop browsers to help you download
                  private posts directly from Instagram.
                </p>
              </div>
            </li>
            <li
              itemScope
              itemProp="mainEntity"
              itemType="https://schema.org/Question"
            >
              <h3 itemProp="name">
                What is the highest quality of videos I can download?
              </h3>
              <div
                itemScope
                itemProp="acceptedAnswer"
                itemType="https://schema.org/Answer"
              >
                <p itemProp="text">
                  The quality of videos depends on the original uploaded video.
                  As for the video, it is HD (720p) in most cases.
                </p>
              </div>
            </li>
            <li
              itemScope
              itemProp="mainEntity"
              itemType="https://schema.org/Question"
            >
              <h3 itemProp="name">Instagram Reels download is allowed?</h3>
              <div
                itemScope
                itemProp="acceptedAnswer"
                itemType="https://schema.org/Answer"
              >
                <p itemProp="text">
                  The short answer is: Yes, from public posts, it&apos;s
                  possible to download Instagram Reels. You can easily download
                  Instagram Reels from your account to your smartphone. You can
                  only download reels for personal use. Downloading Instagram
                  Reels Videos is allowed as long as they are not utilized for
                  commercial purposes.
                </p>
              </div>
            </li>
          </ul>
        </section>
      </section>
    );
  } else {
    return (
      <section className="mt-8 max-w-5xl mx-auto px-4">
        <div className="section-text">
          <div className="section-text__card">
            <picture className="w-full md:w-1/3 flex-shrink-0">
              <source
                type="image/webp"
                srcSet="https://static1.makeuseofimages.com/wordpress/wp-content/uploads/2024/07/youtube-on-smartphone-screen.jpg"
              />
              <img
                src="https://static1.makeuseofimages.com/wordpress/wp-content/uploads/2024/07/youtube-on-smartphone-screen.jpg"
                alt="YouTube Videos Download"
                className="w-full h-64 md:h-full object-cover rounded-l-lg"
              />
            </picture>
            <div className="section-text__content">
              <h2>YouTube Video Downloader</h2>
              <p>
                YouTube is the biggest video sharing platform in the world, and
                provides an excellent experience for users to upload, view, and
                share videos. What it can&apos;t provide is a YouTube video
                download. That is why SaveNow.me is here to help you out!
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <p className="text-lg text-center mb-8">
            With our YouTube video downloader, you can search for and download
            videos, Shorts, and music tracks directly from YouTube – all for
            free! Choose from resolutions up to 4K or convert videos to audio
            formats with a single click, ensuring seamless saving and sharing.
            Ready to try? Paste your video link and start downloading instantly!
          </p>
        </div>

        <section className="section-benefits">
          <h2 className="section-benefits__title">Why Choose SaveNow.me</h2>
          <ul className="section-benefits__list">
            <li>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="42"
                height="42"
                fill="none"
              >
                <g
                  stroke="#000"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="3.5"
                >
                  <path d="M36.75 26.25v7a3.5 3.5 0 0 1-3.5 3.5H8.75a3.5 3.5 0 0 1-3.5-3.5v-7M12.25 17.5 21 26.25l8.75-8.75M21 26.25v-21"></path>
                </g>
              </svg>
              <div>
                <h3>Versatility in Format</h3>
                <p>
                  Download YouTube videos to MP3, MP4, WEBM, and audio-less
                  video files, catering to diverse needs such as music
                  production, offline viewing, and professional editing.
                </p>
              </div>
            </li>
            <li>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="42"
                height="42"
                fill="none"
              >
                <g
                  stroke="#000"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="3.5"
                >
                  <path d="M35 5.25H7a3.5 3.5 0 0 0-3.5 3.5v17.5a3.5 3.5 0 0 0 3.5 3.5h28a3.5 3.5 0 0 0 3.5-3.5V8.75a3.5 3.5 0 0 0-3.5-3.5ZM14 36.75h14M21 29.75v7"></path>
                </g>
              </svg>
              <div>
                <h3>High Quality Options</h3>
                <p>
                  Download YouTube videos, Shorts, and music tracks in high
                  quality, including full HD, 1080p, 4k and even 8k.
                </p>
              </div>
            </li>
            <li>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="42"
                height="42"
                fill="none"
              >
                <path
                  stroke="#000"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="3.5"
                  d="m12.25 19.25 7-15.75a5.25 5.25 0 0 1 5.25 5.25v7h9.905a3.5 3.5 0 0 1 3.5 4.025l-2.415 15.75a3.5 3.5 0 0 1-3.5 2.975H12.25m0-19.25V38.5m0-19.25H7a3.5 3.5 0 0 0-3.5 3.5V35A3.5 3.5 0 0 0 7 38.5h5.25"
                ></path>
              </svg>
              <div>
                <h3>Absolutely Free</h3>
                <p>
                  Enjoy unlimited YouTube video and YouTube Shorts downloads
                  without spending a dime. SaveNow.me is committed to providing
                  a safe and cost-free service for all users.
                </p>
              </div>
            </li>
            <li>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="42"
                height="42"
                fill="none"
              >
                <path
                  stroke="#000"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="3.5"
                  d="M21 38.5s14-7 14-17.5V8.75L21 3.5 7 8.75V21c0 10.5 14 17.5 14 17.5Z"
                ></path>
              </svg>
              <div>
                <h3>Fastly Downloads</h3>
                <p>
                  SaveNow.me offers a fast YouTube video downloading experience.
                  Tasks are completed within seconds, providing you with
                  high-speed downloads.
                </p>
              </div>
            </li>
            <li>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="42"
                height="42"
                fill="none"
              >
                <path
                  stroke="#000"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="3.5"
                  d="M21 38.5s14-7 14-17.5V8.75L21 3.5 7 8.75V21c0 10.5 14 17.5 14 17.5Z"
                ></path>
              </svg>
              <div>
                <h3>No Sign-up Required</h3>
                <p>
                  Our safe YouTube downloader ensures that your ease of access
                  and privacy are our top priorities. No login is required, and
                  we do not store your personal information.
                </p>
              </div>
            </li>
            <li>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="42"
                height="42"
                fill="none"
              >
                <g
                  stroke="#000"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="3.5"
                >
                  <path d="M35 5.25H7a3.5 3.5 0 0 0-3.5 3.5v17.5a3.5 3.5 0 0 0 3.5 3.5h28a3.5 3.5 0 0 0 3.5-3.5V8.75a3.5 3.5 0 0 0-3.5-3.5ZM14 36.75h14M21 29.75v7"></path>
                </g>
              </svg>
              <div>
                <h3>Cross-Platform Compatibility</h3>
                <p>
                  Download YouTube videos instantly across Mac, Android, and
                  Windows devices through any web browser (Chrome/Safari) with
                  no client installation required.
                </p>
              </div>
            </li>
          </ul>
        </section>

        <section className="section-features">
          <h2 className="section-features__title">
            The Best Free Online YouTube Downloader
          </h2>
          <p className="section-features__text">
            Our YouTube downloader is easy to use! Easily download YouTube
            videos, Shorts, and music. Just visit our website - SaveNow.me on
            your device and start enjoying free content now!
          </p>
          <ul className="section-features__list">
            <li className="flex flex-col md:flex-row gap-6 items-center bg-white p-6 rounded-lg shadow-sm border border-gray-100">
              <div className="md:w-1/2">
                <h3 className="text-xl font-bold mb-3 text-gray-800">
                  How to download YouTube videos online via SaveNow.me
                </h3>
                <p className="text-gray-600 mb-4">
                  Our process is simple and straightforward:
                </p>
                <ol className="list-decimal pl-5 mt-2 space-y-2 text-gray-600">
                  <li>
                    Copy the YouTube link of the video and paste it into the
                    input line
                  </li>
                  <li>
                    Click &quot;Download&quot; and wait for the video to be
                    ready
                  </li>
                  <li>
                    Select the desired download options and click
                    &quot;Download&quot;
                  </li>
                </ol>
              </div>
              <div className="md:w-1/2">
                <picture className="w-full">
                  <source
                    type="image/webp"
                    srcSet="https://images.shiksha.com/mediadata/ugcDocuments/images/wordpressImages/2023_07_How-to-download-youtube-videos.jpg"
                  />
                  <img
                    src="https://images.shiksha.com/mediadata/ugcDocuments/images/wordpressImages/2023_07_How-to-download-youtube-videos.jpg"
                    loading="lazy"
                    alt="How to download YouTube videos"
                    className="w-full h-64 object-cover rounded-lg shadow-md"
                  />
                </picture>
              </div>
            </li>
          </ul>
        </section>

        <section
          className="section-faq"
          itemScope
          itemType="https://schema.org/FAQPage"
        >
          <h2 className="section-faq__title">
            Frequently asked questions (FAQ)
          </h2>
          <p className="section-faq__text">
            This FAQ provides information on frequent questions or concerns
            about the SaveNow.me YouTube downloader. If you can&apos;t find the
            answer to your question, feel free to contact us.
          </p>
          <ul>
            <li
              itemScope
              itemProp="mainEntity"
              itemType="https://schema.org/Question"
            >
              <h3 itemProp="name">Is it legal to download YouTube videos?</h3>
              <div
                itemScope
                itemProp="acceptedAnswer"
                itemType="https://schema.org/Answer"
              >
                <p itemProp="text">
                  Downloading YouTube videos for personal use is generally
                  acceptable in many jurisdictions. However, it&apos;s important
                  to note that redistributing, selling, or using downloaded
                  content for commercial purposes may violate copyright laws.
                  Always respect the content creator&apos;s rights and
                  YouTube&apos;s terms of service.
                </p>
              </div>
            </li>
            <li
              itemScope
              itemProp="mainEntity"
              itemType="https://schema.org/Question"
            >
              <h3 itemProp="name">
                What video formats can I download from YouTube?
              </h3>
              <div
                itemScope
                itemProp="acceptedAnswer"
                itemType="https://schema.org/Answer"
              >
                <p itemProp="text">
                  With SaveNow.me, you can download YouTube videos in various
                  formats including MP4, WEBM, and MP3 (audio only). We offer
                  different quality options ranging from 360p to 4K, depending
                  on the original video quality.
                </p>
              </div>
            </li>
            <li
              itemScope
              itemProp="mainEntity"
              itemType="https://schema.org/Question"
            >
              <h3 itemProp="name">
                Can I download YouTube videos on my mobile device?
              </h3>
              <div
                itemScope
                itemProp="acceptedAnswer"
                itemType="https://schema.org/Answer"
              >
                <p itemProp="text">
                  Yes! SaveNow.me works on all devices including smartphones and
                  tablets. Simply open our website in your mobile browser, paste
                  the YouTube video link, and download your content.
                </p>
              </div>
            </li>
            <li
              itemScope
              itemProp="mainEntity"
              itemType="https://schema.org/Question"
            >
              <h3 itemProp="name">
                Is there a limit to how many videos I can download?
              </h3>
              <div
                itemScope
                itemProp="acceptedAnswer"
                itemType="https://schema.org/Answer"
              >
                <p itemProp="text">
                  No, there are no limits on the number of videos you can
                  download using our service. You can download as many videos as
                  you need, completely free of charge.
                </p>
              </div>
            </li>
            <li
              itemScope
              itemProp="mainEntity"
              itemType="https://schema.org/Question"
            >
              <h3 itemProp="name">
                Can I download YouTube Shorts with SaveNow.me?
              </h3>
              <div
                itemScope
                itemProp="acceptedAnswer"
                itemType="https://schema.org/Answer"
              >
                <p itemProp="text">
                  Yes, our service fully supports YouTube Shorts downloads.
                  Simply copy the URL of the Short and paste it into our
                  downloader to save it to your device.
                </p>
              </div>
            </li>
            <li
              itemScope
              itemProp="mainEntity"
              itemType="https://schema.org/Question"
            >
              <h3 itemProp="name">
                Do I need to create an account to use SaveNow.me?
              </h3>
              <div
                itemScope
                itemProp="acceptedAnswer"
                itemType="https://schema.org/Answer"
              >
                <p itemProp="text">
                  No, we don&apos;t require any registration or account
                  creation. Our service is completely free to use without any
                  login requirements, ensuring your privacy and convenience.
                </p>
              </div>
            </li>
          </ul>
        </section>
      </section>
    );
  }
};

export default InfoArticle;
