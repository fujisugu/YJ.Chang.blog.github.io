import Link from 'next/link';

export const metadata = {
  title: '吉他課程｜張永傑',
  description: '歌曲 Intro 練習、刷法圖解與示範影片，以及第 5 堂曲風探索與歌曲聆聽。',
};

const songs = [
  {
    artist: '告五人',
    title: '帶我去找夜生活',
    url: 'https://youtu.be/F17B80O6iJQ?si=0vIVBnIXL6a7CaYP',
  },
  {
    artist: '伍佰',
    title: '挪威的森林',
    url: 'https://youtu.be/ZTQ3E883_K4?si=wvY-XsgkryKQefa0',
  },
  {
    artist: '芒果醬',
    title: '九彎十八拐',
    url: 'https://youtu.be/r5hCXCvrxfc?si=K5fpTLxpLqU2OgZG',
  },
  {
    artist: 'MONGOL800',
    title: '小さな恋のうた',
    url: 'https://youtu.be/q_wEuxXN5TU?si=eJw_hHHku1oJercw',
  },
];

const lessons = [
  {
    number: '01',
    title: '力道大小控制',
    description:
      '先保持穩定的拍點，練習用不同力道刷弦，聽聽輕刷與重刷的音量差異。',
    tip: '練習提醒：手腕保持放鬆，重刷時也不要整隻手用力繃緊。',
    image: '/guitar-course/strumming-1.png',
    imageAlt: '力道大小控制的刷法練習圖',
    video: '/guitar-course/strummingvideo1.mp4',
  },
  {
    number: '02',
    title: '上下刷與重音',
    description:
      '練習上刷與下刷的交替，配合重音位置，讓節奏產生不同的律動。',
    tip: '練習提醒：刷弦方向與重音是兩件事，上刷與下刷都能做出重音。',
    image: '/guitar-course/strumming-2.png',
    imageAlt: '上下刷與重音的刷法練習圖',
    video: '/guitar-course/strummingvideo2.mp4',
  },
  {
    number: '03',
    title: '綜合練習',
    description:
      '把力道控制、上下刷與重音變化結合起來，先慢慢刷順，再逐步提高速度。',
    tip: '練習提醒：先用熟悉的和弦練習，把注意力放在右手節奏。',
    image: '/guitar-course/strumming-3.png',
    imageAlt: '綜合刷法練習圖',
    video: '/guitar-course/strummingvideo3.mp4',
  },
];

// 第 5 堂：修改曲風與新增歌曲時，編輯以下兩組資料即可。
const musicStyles = [
  {
    "title": "Blues Rock｜藍調搖滾",
    "description": "本堂列入曲風認識清單，相關技巧與示範歌曲留待後續課堂補充。"
  },
  {
    "title": "Rock / Punk｜搖滾與龐克",
    "description": "從和弦、刷奏與段落變化，聽出直接有力的節奏，以及吉他如何帶動歌曲情緒。"
  },
  {
    "title": "Funk / Disco",
    "description": "注意反拍、切分音與左手悶音，感受電吉他像打擊樂器一樣推動節奏。"
  },
  {
    "title": "City Pop / R&B",
    "description": "留意七和弦、分解和弦與節奏裝飾，聽聽和弦色彩以及樂器之間的空間。"
  },
  {
    "title": "Dream Pop / Shoegaze",
    "description": "留意延音、反覆樂句、空間效果與層層堆疊的吉他聲響，感受整體氛圍。"
  }
];

// 尚未提供指定影片網址；url 填入網址後，按鈕會自動改為直接聆聽。
const listeningSongs = [
  {
    "artist": "庸俗救星 Vulgar Savior",
    "title": "夢醒時分 Dream to Awakening",
    "category": "Funk 聆聽",
    "focus": "注意前奏的節奏律動，聽聽切音與音符之間的空隙。",
    "url": null
  },
  {
    "artist": "落日飛車 Sunset Rollercoaster",
    "title": "My Jinji",
    "category": "City Pop / R&B 聆聽",
    "focus": "聽聽溫暖的吉他音色、和弦色彩，以及吉他與其他樂器如何搭配。",
    "url": null
  },
  {
    "artist": "溫蒂漫步 Wendy Wander",
    "title": "我想和你一起",
    "category": "氛圍與律動",
    "focus": "留意空間感與反覆樂句，也試著找出講義提到的 Funk 律動元素。",
    "url": null
  },
  {
    "artist": "告五人",
    "title": "披星戴月的想你",
    "category": "流行歌曲中的電吉他",
    "focus": "觀察吉他如何配合主唱，在不同段落中與其他樂器堆疊層次。",
    "url": null
  },
  {
    "artist": "草東沒有派對",
    "title": "山海",
    "category": "Alternative Rock 聆聽",
    "focus": "比較較安靜與較強烈的段落，聽聽彈法與力度如何帶動情緒。",
    "url": null
  },
  {
    "artist": "周杰倫",
    "title": "一路向北",
    "category": "Pop Rock 聆聽",
    "focus": "留意吉他如何配合歌曲推進，並在不同段落調整存在感。",
    "url": null
  },
  {
    "artist": "粗大Band",
    "title": "抱歉我不是那麼完美",
    "category": "Riff 與刷奏",
    "focus": "注意反覆出現的 Riff 與直接有力的刷奏，聽聽簡單的素材如何組成歌曲層次。",
    "url": null
  },
  {
    "artist": "怕胖團",
    "title": "月旁月光",
    "category": "龐克與編曲層次",
    "focus": "以講義提到的融合編曲為方向，留意吉他之外的聲音如何一起堆疊歌曲層次。",
    "url": null
  }
];

export default function GuitarCourse() {
  return (
    <div className="min-h-screen bg-[#121212] font-sans text-[#e0e0e0]">
      {/* 頂部導覽 */}
      <header className="border-b-2 border-[#1e3a5f] bg-[#1e1e1e]">
        <nav
          aria-label="課程導覽"
          className="mx-auto flex max-w-[900px] flex-wrap items-center justify-between gap-4 px-5 py-5"
        >
          <Link
            href="/"
            className="text-sm text-gray-300 transition-colors hover:text-[#1e3a5f]"
          >
            ← 返回首頁
          </Link>

          <div className="flex flex-wrap gap-5 text-sm">
            <a
              href="#songs"
              className="transition-colors hover:text-[#1e3a5f]"
            >
              講義歌曲
            </a>
            <a
              href="#strumming"
              className="transition-colors hover:text-[#1e3a5f]"
            >
              刷法教學
            </a>
            <a
              href="#lesson-5"
              className="transition-colors hover:text-[#1e3a5f]"
            >
             曲風與歌曲
            </a>
          </div>
        </nav>
      </header>

      <main className="mx-auto max-w-[900px] space-y-14 px-5 py-10 sm:py-14">
        {/* 頁面介紹 */}
        <section>
          <p className="mb-3 text-sm font-semibold tracking-widest text-[#1e3a5f]">
            GUITAR LESSONS
          </p>
          <h1 className="mb-4 text-3xl font-bold text-white sm:text-4xl">
            吉他課程
          </h1>
          <p className="max-w-2xl leading-8 text-gray-300">
            把課堂上的歌曲練習、刷法圖解與示範影片整理在這裡。
            拿起吉他，照自己的步調慢慢練。
          </p>
        </section>

        {/* 第一項：講義歌曲 */}
        <section id="songs" className="scroll-mt-6">
          <h2 className="mb-3 text-2xl font-bold text-[#1e3a5f]">
            01 · 講義歌曲
          </h2>
          <p className="mb-6 leading-7 text-gray-400">
            本區練習各首歌曲的 Intro（前奏）。
            連結開啟歌曲影片，練習段落請搭配講義。
          </p>

          <div className="grid gap-4 sm:grid-cols-2">
            {songs.map((song) => (
              <article
                key={song.url}
                className="flex flex-col rounded-lg border border-[#333] bg-[#1e1e1e] p-5"
              >
                <div className="mb-4 flex items-center justify-between gap-3">
                  <p className="text-sm text-gray-400">
                    {song.artist}
                  </p>
                  <span className="shrink-0 rounded-full bg-[#1e3a5f]/15 px-3 py-1 text-xs text-[#8faed1]">
                    Intro 練習
                  </span>
                </div>

                <h3 className="mb-6 text-xl font-semibold text-white">
                  {song.title}
                </h3>

                <a
                  href={song.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`在 YouTube 開啟 ${song.artist}〈${song.title}〉（新分頁）`}
                  className="mt-auto self-start text-sm text-[#8faed1] underline-offset-4 hover:underline"
                >
                  前往 YouTube 聆聽 ↗
                </a>
              </article>
            ))}
          </div>
        </section>

        {/* 第二項：刷法圖文與影片 */}
        <section id="strumming" className="scroll-mt-6">
          <h2 className="mb-3 text-2xl font-bold text-[#1e3a5f]">
            02 · 刷法圖文與影片
          </h2>
          <p className="mb-6 leading-7 text-gray-400">
            先看圖理解節奏，再播放示範影片，依序練習力道、重音與綜合應用。
          </p>

          <div className="space-y-6">
            {lessons.map((lesson) => (
              <article
                key={lesson.number}
                className="overflow-hidden rounded-lg border border-[#333] bg-[#1e1e1e]"
              >
                <div className="p-5 sm:p-6">
                  <div className="mb-4 flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1e3a5f]/20 text-sm font-bold text-[#8faed1]">
                      {lesson.number}
                    </span>
                    <h3 className="text-xl font-semibold text-white">
                      {lesson.title}
                    </h3>
                  </div>

                  <p className="mb-6 leading-7 text-gray-300">
                    {lesson.description}
                  </p>

                  <div className="space-y-6">
                    {/* 刷法圖片 */}
                    <div>
                      <h4 className="mb-3 text-sm font-medium text-gray-400">
                        刷法圖解
                      </h4>

                      <div className="overflow-hidden rounded-lg bg-[#faf9f2] p-3 sm:p-5">
                        <img
                          src={lesson.image}
                          alt={lesson.imageAlt}
                          loading="lazy"
                          className="mx-auto block h-auto w-full"
                        />
                      </div>
                    </div>

                    {/* 本機 MP4 示範影片 */}
                    <div>
                      <h4 className="mb-3 text-sm font-medium text-gray-400">
                        示範影片
                      </h4>

                      <div className="overflow-hidden rounded-lg bg-black">
                        <video
                          controls
                          playsInline
                          preload="metadata"
                          aria-label={`${lesson.title}示範影片`}
                          className="block max-h-[520px] w-full"
                        >
                          <source
                            src={lesson.video}
                            type="video/mp4"
                          />
                          您的瀏覽器不支援影片播放，請使用下方連結開啟影片。
                        </video>
                      </div>

                      <a
                        href={lesson.video}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-block text-sm text-[#8faed1] underline-offset-4 hover:underline"
                      >
                        無法播放？另開影片 ↗
                      </a>
                    </div>
                  </div>

                  <p className="mt-5 rounded-lg bg-[#1e3a5f]/10 px-4 py-3 text-sm leading-7 text-[#b8cce4]">
                    {lesson.tip}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 第三項：第 5 堂課程 */}
        <section id="lesson-5" className="scroll-mt-6">
          <h2 className="mb-3 text-2xl font-bold text-[#1e3a5f]">
            03 · 曲風探索與歌曲聆聽
          </h2>
          <div className="mb-4 flex flex-wrap items-center gap-3 text-xs">
            <span className="rounded-full bg-[#1e3a5f]/15 px-3 py-1 text-[#8faed1]">
              第 5 堂 · 練練練練
            </span>
            <time dateTime="2026-12-06" className="text-gray-400">
              2026.12.06 新增
            </time>
          </div>
          <p className="mb-6 leading-7 text-gray-400">
            從不同曲風認識電吉他的角色，找出自己喜歡的聲音，
            再把刷弦、切音與和弦變化放進歌曲裡。
          </p>

          <div className="mb-8 rounded-lg border border-[#333] bg-[#1e1e1e] p-5 sm:p-6">
            <h3 className="mb-5 text-xl font-semibold text-white">
              5.1 · 找到喜歡的曲風
            </h3>
            <div className="grid gap-4 sm:grid-cols-2">
              {musicStyles.map((style) => (
                <div key={style.title} className="rounded-lg border border-[#333] bg-[#171717] p-4">
                  <h4 className="mb-2 font-semibold text-[#b8cce4]">{style.title}</h4>
                  <p className="text-sm leading-7 text-gray-300">{style.description}</p>
                </div>
              ))}
            </div>
            <p className="mt-5 rounded-lg bg-[#1e3a5f]/10 px-4 py-3 text-sm leading-7 text-[#b8cce4]">
              曲風之間常會互相融合。以下分類是這堂課的聆聽切入點，
              不代表一首歌只能屬於一種風格。
            </p>
          </div>

          <h3 className="mb-3 text-xl font-semibold text-white">
            5.2 · 實際歌曲：聽見吉他的角色
          </h3>
          <p className="mb-6 leading-7 text-gray-400">
            先聆聽、再觀察，不必急著整首彈完。
            留意吉他何時出現、如何配合主唱，以及主副歌的變化。
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            {listeningSongs.map((song) => (
              <article key={`${song.artist}-${song.title}`} className="flex flex-col rounded-lg border border-[#333] bg-[#1e1e1e] p-5">
                <span className="mb-4 self-start rounded-full bg-[#1e3a5f]/15 px-3 py-1 text-xs text-[#8faed1]">
                  {song.category}
                </span>
                <p className="mb-2 text-sm text-gray-400">{song.artist}</p>
                <h4 className="mb-3 text-xl font-semibold text-white">{song.title}</h4>
                <p className="mb-5 text-sm leading-7 text-gray-300">{song.focus}</p>
                <a
                  href={song.url || `https://www.youtube.com/results?search_query=${encodeURIComponent(`${song.artist} ${song.title}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${song.url ? '聆聽' : '搜尋'} ${song.artist}〈${song.title}〉（新分頁）`}
                  className="mt-auto self-start text-sm text-[#8faed1] underline-offset-4 hover:underline"
                >
                  {song.url ? '前往 YouTube 聆聽 ↗' : '在 YouTube 搜尋歌曲 ↗'}
                </a>
              </article>
            ))}
          </div>

          <div className="mt-6 rounded-lg border border-[#333] bg-[#1e1e1e] p-5">
            <h3 className="mb-2 text-lg font-semibold text-white">
              複習 · MONGOL800〈小さな恋のうた〉
            </h3>
            <p className="mb-3 text-sm leading-7 text-gray-300">
              這堂課也用這首歌介紹 Punk Rock。回到原本的歌曲區，
              複習直接有力的和弦刷奏與穩定拍點。
            </p>
            <a href="#songs" className="text-sm text-[#8faed1] underline-offset-4 hover:underline">
              返回講義歌曲 ↑
            </a>
          </div>
        </section>
      </main>

      <footer className="bg-[#0a0a0a] px-5 py-8 text-center text-sm text-[#777]">
        &copy; 2026 張永傑. All Rights Reserved.
      </footer>
    </div>
  );
}