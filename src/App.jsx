import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useSpring, AnimatePresence } from 'framer-motion';
import {
  Phone,
  Clock,
  MapPin,
  Users,
  CalendarOff,
  ChevronDown,
  ArrowUp,
} from 'lucide-react';

function InstagramIcon({ size = 18, strokeWidth = 1.5, ...props }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

/** LINE ロゴ（Simple Icons 準拠の単一パス。テキスト要素は使わず flex 内でも潰れない） */
function LineIcon({ size = 18, ...props }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      role="img"
      aria-hidden
      style={{ display: 'block', flexShrink: 0 }}
      {...props}
    >
      <path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63h2.386c.346 0 .627.285.627.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63.346 0 .628.285.628.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.282.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314" />
    </svg>
  );
}
import {
  siteConfig,
  colors,
  heroData,
  menuItems,
  shopInfo,
  narrativeSections,
} from './content';

/* ====================================================================
   ユーティリティ: シネマティック・フォーカス用フック
   ==================================================================== */

function useTypingText(text, trigger, speed = 40) {
  const [displayed, setDisplayed] = useState('');
  useEffect(() => {
    if (!trigger) {
      setDisplayed('');
      return;
    }
    let i = 0;
    setDisplayed('');
    const interval = setInterval(() => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) clearInterval(interval);
    }, speed);
    return () => clearInterval(interval);
  }, [text, trigger, speed]);
  return displayed;
}

function useMagneticEffect(ref, strength = 0.3) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const handleMove = (e) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) * strength;
      const dy = (e.clientY - cy) * strength;
      setOffset({ x: dx, y: dy });
    };

    const handleLeave = () => setOffset({ x: 0, y: 0 });

    el.addEventListener('mousemove', handleMove);
    el.addEventListener('mouseleave', handleLeave);
    return () => {
      el.removeEventListener('mousemove', handleMove);
      el.removeEventListener('mouseleave', handleLeave);
    };
  }, [ref, strength]);

  return offset;
}

/* ====================================================================
   ヘッダー / ナビゲーション
   ==================================================================== */

const NAV_ITEMS = [
  { label: 'お品書き', href: '#menu' },
  { label: '空間', href: '#narrative' },
  { label: 'ご案内', href: '#info' },
];

/** ハンバーガー3本線が開閉時にスムーズに X（閉じる）形へ変形するアイコン */
function HamburgerToggleIcon({ open }) {
  const transition = { duration: 0.38, ease: [0.22, 1, 0.36, 1] };
  const barBase = {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 2,
    borderRadius: 1,
    backgroundColor: 'currentColor',
    transformOrigin: 'center',
  };
  return (
    <span
      style={{
        position: 'relative',
        display: 'inline-block',
        width: 22,
        height: 18,
        verticalAlign: 'middle',
      }}
      aria-hidden
    >
      <motion.span
        style={{ ...barBase, top: 0 }}
        animate={open ? { y: 8, rotate: 45 } : { y: 0, rotate: 0 }}
        transition={transition}
      />
      <motion.span
        style={{ ...barBase, top: 8 }}
        animate={
          open
            ? { opacity: 0, scaleX: 0 }
            : { opacity: 1, scaleX: 1 }
        }
        transition={{ ...transition, duration: open ? 0.22 : 0.28 }}
      />
      <motion.span
        style={{ ...barBase, top: 16 }}
        animate={open ? { y: -8, rotate: -45 } : { y: 0, rotate: 0 }}
        transition={transition}
      />
    </span>
  );
}

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const handleNavClick = () => setMenuOpen(false);

  return (
    <>
      <motion.header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          // メニュー表示中はオーバーレイ(105)より上にし、ハンバーガー→×のトグルを操作可能にする
          zIndex: menuOpen ? 120 : 100,
          padding: scrolled ? '12px 40px' : '24px 40px',
          background: scrolled ? 'rgba(250, 246, 241, 0.92)' : 'transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(212, 163, 115, 0.2)' : 'none',
            transition: 'all 0.5s cubic-bezier(0.22, 1, 0.36, 1)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <a href="#top" style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
          <span
            style={{
              fontWeight: 600,
              fontSize: scrolled ? '1.2rem' : '1.4rem',
              color: scrolled ? colors.accent : colors.base,
              letterSpacing: '0.15em',
              transition: 'all 0.5s ease',
            }}
          >
            {siteConfig.name}
          </span>
          <span
            style={{
              fontSize: '0.7rem',
              color: scrolled ? colors.textLight : 'rgba(250, 246, 241, 0.7)',
              letterSpacing: '0.3em',
              transition: 'all 0.5s ease',
            }}
          >
            {siteConfig.nameEn}
          </span>
        </a>

        {/* デスクトップナビ */}
        <nav className="desktop-nav">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              style={{
                fontSize: '0.8rem',
                letterSpacing: '0.2em',
                color: scrolled ? colors.text : colors.base,
                transition: 'color 0.4s ease',
                position: 'relative',
              }}
              onMouseEnter={(e) => (e.target.style.color = colors.primary)}
              onMouseLeave={(e) =>
                (e.target.style.color = scrolled ? colors.text : colors.base)
              }
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* ハンバーガーボタン（表示は index.css の .hamburger-btn のみで制御／インライン display は付けない） */}
        <button
          className="hamburger-btn"
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'メニューを閉じる' : 'メニューを開く'}
          aria-expanded={menuOpen}
          style={{
            width: 44,
            height: 44,
            alignItems: 'center',
            justifyContent: 'center',
            // メニュー表示中・スクロール後はアクセント色、ヒーロー上は淡色だが開閉時は必ず濃色で視認性を確保
            color:
              menuOpen || scrolled ? colors.accent : colors.base,
            transition: 'color 0.4s ease',
            flexShrink: 0,
            zIndex: 110,
          }}
        >
          <HamburgerToggleIcon open={menuOpen} />
        </button>
      </motion.header>

      {/* モバイルドロワー */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* バックドロップ */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setMenuOpen(false)}
              style={{
                position: 'fixed',
                inset: 0,
                background: 'rgba(44, 24, 16, 0.5)',
                zIndex: 105,
                backdropFilter: 'blur(4px)',
              }}
            />

            {/* ドロワーパネル */}
            <motion.nav
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              style={{
                position: 'fixed',
                top: 0,
                right: 0,
                bottom: 0,
                width: 'min(320px, 80vw)',
                background: colors.base,
                zIndex: 106,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                gap: 0,
                boxShadow: '-8px 0 40px rgba(92, 61, 46, 0.15)',
              }}
            >
              {/* 閉じるはヘッダーのハンバーガー（×）トグル＋背景タップに統一（重複ボタンは置かない） */}

              {/* ロゴ */}
              <div style={{ marginBottom: 48, textAlign: 'center' }}>
                <span
                  style={{
                    fontSize: '1.4rem',
                    fontWeight: 600,
                    color: colors.accent,
                    letterSpacing: '0.15em',
                    display: 'block',
                  }}
                >
                  {siteConfig.name}
                </span>
                <span
                  style={{
                    fontSize: '0.6rem',
                    color: colors.textLight,
                    letterSpacing: '0.35em',
                  }}
                >
                  {siteConfig.nameEn}
                </span>
              </div>

              {/* ナビリンク */}
              {NAV_ITEMS.map((item, i) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={handleNavClick}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.08, duration: 0.4, ease: 'easeOut' }}
                  style={{
                    fontSize: '1rem',
                    letterSpacing: '0.25em',
                    color: colors.text,
                    padding: '18px 0',
                    position: 'relative',
                  }}
                  onMouseEnter={(e) => (e.target.style.color = colors.primary)}
                  onMouseLeave={(e) => (e.target.style.color = colors.text)}
                >
                  {item.label}
                </motion.a>
              ))}

              {/* 区切り線 */}
              <div
                style={{
                  width: 40,
                  height: 1,
                  background: colors.primary,
                  margin: '32px 0',
                  opacity: 0.5,
                }}
              />

              {/* 電話ボタン */}
              <motion.a
                href={`tel:${shopInfo.phone.replace(/-/g, '')}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.4 }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '14px 36px',
                  background: colors.primary,
                  color: colors.accent,
                  borderRadius: 60,
                  fontSize: '0.85rem',
                  fontWeight: 500,
                  letterSpacing: '0.1em',
                }}
              >
                <Phone size={16} strokeWidth={1.5} />
                {shopInfo.phone}
              </motion.a>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

/* ====================================================================
   ヒーローセクション: シネマティック・フォーカス（ボケ → 鮮明、モノクロ → カラー）
   ==================================================================== */

function HeroSection() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const img = new Image();
    img.src = heroData.image;
    img.onload = () => setTimeout(() => setLoaded(true), 200);
  }, []);

  return (
    <section
      id="top"
      style={{
        position: 'relative',
        height: '100vh',
        width: '100%',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* 背景画像: ボケ→鮮明 / モノクロ→カラー */}
      <motion.div
        initial={{ filter: 'blur(20px) grayscale(100%)', scale: 1.15 }}
        animate={
          loaded
            ? { filter: 'blur(0px) grayscale(0%)', scale: 1 }
            : {}
        }
        transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url(${heroData.image})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      {/* オーバーレイ */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, rgba(44,24,16,0.3) 0%, rgba(44,24,16,0.6) 100%)',
        }}
      />

      {/* テキスト */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={loaded ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1.4, delay: 1.2, ease: 'easeOut' }}
        style={{
          position: 'relative',
          zIndex: 2,
          textAlign: 'center',
          color: colors.base,
          padding: '0 24px',
        }}
      >
        <h1
          style={{
            fontSize: 'clamp(2.4rem, 6vw, 5rem)',
            fontWeight: 300,
            letterSpacing: '0.2em',
            marginBottom: 16,
          }}
        >
          {siteConfig.name}
        </h1>
        <div
          style={{
            width: 60,
            height: 1,
            background: colors.primary,
            margin: '0 auto 20px',
          }}
        />
        <p
          style={{
            fontSize: 'clamp(0.9rem, 2vw, 1.2rem)',
            fontWeight: 300,
            letterSpacing: '0.25em',
            opacity: 0.9,
          }}
        >
          {siteConfig.tagline}
        </p>
      </motion.div>

      {/* スクロール誘導 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={loaded ? { opacity: 1 } : {}}
        transition={{ delay: 2.5, duration: 1 }}
        style={{
          position: 'absolute',
          bottom: 40,
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 8,
          color: colors.base,
        }}
      >
        <span style={{ fontSize: '0.65rem', letterSpacing: '0.3em', opacity: 0.7 }}>
          SCROLL
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
        >
          <ChevronDown size={18} strokeWidth={1} />
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ====================================================================
   ナラティブセクション: フルスクリーン背景固定 + タイピングテキスト
   ==================================================================== */

function NarrativeSection({ data, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.5, once: true });
  const typedHeading = useTypingText(data.heading, isInView, 80);
  const [showBody, setShowBody] = useState(false);

  useEffect(() => {
    if (isInView) {
      const timer = setTimeout(() => setShowBody(true), data.heading.length * 80 + 200);
      return () => clearTimeout(timer);
    }
  }, [isInView, data.heading.length]);

  return (
    <section
      id={index === 0 ? 'narrative' : undefined}
      ref={ref}
      style={{
        position: 'relative',
        height: '100vh',
        width: '100%',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* 背景画像: ボケ→鮮明 + モノクロ→カラー */}
      <motion.div
        initial={{ filter: 'blur(12px) grayscale(100%)' }}
        animate={isInView ? { filter: 'blur(0px) grayscale(0%)' } : {}}
        transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url(${data.image})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      />

      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: colors.overlay,
        }}
      />

      <div
        style={{
          position: 'relative',
          zIndex: 2,
          maxWidth: 640,
          padding: '0 32px',
          color: colors.base,
        }}
      >
        <h2
          style={{
            fontSize: 'clamp(1.6rem, 4vw, 2.8rem)',
            fontWeight: 400,
            letterSpacing: '0.15em',
            marginBottom: 24,
            minHeight: '1.2em',
          }}
        >
          {typedHeading}
          {isInView && typedHeading.length < data.heading.length && (
            <motion.span
              animate={{ opacity: [1, 0] }}
              transition={{ repeat: Infinity, duration: 0.6 }}
              style={{ borderRight: `2px solid ${colors.primary}`, marginLeft: 2 }}
            >
              &nbsp;
            </motion.span>
          )}
        </h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={showBody ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: 'easeOut' }}
        >
          {data.body.split('\n').map((line, i) => (
            <p
              key={i}
              style={{
                fontSize: 'clamp(0.85rem, 1.4vw, 1rem)',
                lineHeight: 2.2,
                fontWeight: 300,
                opacity: 0.9,
                letterSpacing: '0.08em',
              }}
            >
              {line}
            </p>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ====================================================================
   メニューセクション: 人気TOP5
   ==================================================================== */

function MenuCard({ item, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.3, once: true });
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50, rotate: -1 }}
      animate={
        isInView
          ? { opacity: 1, y: 0, rotate: 0 }
          : {}
      }
      transition={{
        duration: 0.8,
        delay: index * 0.15,
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: '#fff',
        borderRadius: 4,
        overflow: 'hidden',
        cursor: 'default',
        boxShadow: hovered
          ? '0 20px 60px rgba(92, 61, 46, 0.15)'
          : '0 4px 20px rgba(92, 61, 46, 0.06)',
        transition: 'box-shadow 0.5s ease',
      }}
    >
      {/* 画像: ホバーで自然に食欲を引き立てる（過度なセピアは使わない） */}
      <div style={{ overflow: 'hidden', aspectRatio: item.aspect, position: 'relative' }}>
        <motion.img
          src={item.image}
          alt={item.name}
          loading="lazy"
          animate={{
            scale: hovered ? 1.05 : 1,
            filter: hovered
              ? 'saturate(112%) contrast(104%) brightness(1.04)'
              : 'saturate(100%) contrast(100%) brightness(1)',
          }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
        <motion.div
          aria-hidden
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          style={{
            position: 'absolute',
            inset: 0,
            // ほんのり暖色を重ねて「焼き色・温かみ」を演出
            background:
              'linear-gradient(180deg, rgba(212, 163, 115, 0.08) 0%, rgba(92, 61, 46, 0.14) 100%)',
            pointerEvents: 'none',
          }}
        />
        {/* ランク */}
        <div
          style={{
            position: 'absolute',
            top: 12,
            left: 12,
            background: colors.accent,
            color: colors.base,
            width: 32,
            height: 32,
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '0.75rem',
            fontWeight: 600,
            letterSpacing: 0,
          }}
        >
          {item.rank}
        </div>
      </div>

      <div style={{ padding: '20px 24px 24px' }}>
        <h3
          style={{
            fontSize: '1rem',
            fontWeight: 500,
            letterSpacing: '0.1em',
            marginBottom: 8,
            color: colors.text,
          }}
        >
          {item.name}
        </h3>
        <p
          style={{
            fontSize: '0.8rem',
            lineHeight: 1.9,
            color: colors.textLight,
            marginBottom: 12,
          }}
        >
          {item.description}
        </p>
        <p
          style={{
            fontSize: '1rem',
            fontWeight: 600,
            color: colors.primary,
            letterSpacing: '0.05em',
          }}
        >
          {item.price.toLocaleString()}
          <span style={{ fontSize: '0.7rem', fontWeight: 400, marginLeft: 2 }}>
            円（税込）
          </span>
        </p>
      </div>
    </motion.div>
  );
}

function MenuSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.1, once: true });

  return (
    <section
      id="menu"
      ref={ref}
      style={{
        padding: 'clamp(80px, 12vh, 140px) clamp(20px, 5vw, 80px)',
        background: colors.base,
        position: 'relative',
      }}
    >
      {/* セクションヘッダー */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        style={{ textAlign: 'center', marginBottom: 'clamp(40px, 6vh, 80px)' }}
      >
        <span
          style={{
            fontSize: '0.65rem',
            letterSpacing: '0.4em',
            color: colors.primary,
            display: 'block',
            marginBottom: 12,
          }}
        >
          POPULAR MENU
        </span>
        <h2
          style={{
            fontSize: 'clamp(1.6rem, 3.5vw, 2.4rem)',
            fontWeight: 400,
            letterSpacing: '0.18em',
            color: colors.text,
          }}
        >
          人気のお品書き
        </h2>
        <div
          style={{
            width: 40,
            height: 1,
            background: colors.primary,
            margin: '20px auto 0',
          }}
        />
      </motion.div>

      {/* カードグリッド */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 'clamp(20px, 3vw, 36px)',
          maxWidth: 1200,
          margin: '0 auto',
        }}
      >
        {menuItems.map((item, i) => (
          <MenuCard key={item.id} item={item} index={i} />
        ))}
      </div>
    </section>
  );
}

/* ====================================================================
   店舗情報セクション
   ==================================================================== */

function InfoRow({ icon: Icon, label, children }) {
  return (
    <div
      style={{
        display: 'flex',
        gap: 16,
        alignItems: 'flex-start',
        padding: '16px 0',
        borderBottom: `1px solid rgba(212, 163, 115, 0.15)`,
      }}
    >
      <Icon size={18} color={colors.primary} strokeWidth={1.5} style={{ marginTop: 3, flexShrink: 0 }} />
      <div>
        <span
          style={{
            fontSize: '0.7rem',
            letterSpacing: '0.2em',
            color: colors.textLight,
            display: 'block',
            marginBottom: 4,
          }}
        >
          {label}
        </span>
        <div style={{ fontSize: '0.9rem', lineHeight: 1.8 }}>{children}</div>
      </div>
    </div>
  );
}

function InfoSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.2, once: true });

  return (
    <section
      id="info"
      ref={ref}
      style={{
        padding: 'clamp(80px, 12vh, 140px) clamp(20px, 5vw, 80px)',
        background: '#fff',
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        style={{ textAlign: 'center', marginBottom: 'clamp(40px, 6vh, 80px)' }}
      >
        <span
          style={{
            fontSize: '0.65rem',
            letterSpacing: '0.4em',
            color: colors.primary,
            display: 'block',
            marginBottom: 12,
          }}
        >
          INFORMATION
        </span>
        <h2
          style={{
            fontSize: 'clamp(1.6rem, 3.5vw, 2.4rem)',
            fontWeight: 400,
            letterSpacing: '0.18em',
          }}
        >
          ご案内
        </h2>
        <div
          style={{
            width: 40,
            height: 1,
            background: colors.primary,
            margin: '20px auto 0',
          }}
        />
      </motion.div>

      <div
        style={{
          maxWidth: 1100,
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 460px), 1fr))',
          gap: 'clamp(32px, 5vw, 64px)',
          alignItems: 'start',
        }}
      >
        {/* 左: 基本情報 */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <InfoRow icon={Clock} label="営業時間">
            {shopInfo.hours.map((h) => (
              <div key={h.label}>
                <strong style={{ fontWeight: 500 }}>{h.label}</strong>
                <span style={{ marginLeft: 12, color: colors.textLight }}>{h.time}</span>
              </div>
            ))}
          </InfoRow>
          <InfoRow icon={CalendarOff} label="定休日">
            {shopInfo.closedDay}
          </InfoRow>
          <InfoRow icon={Users} label="席数">
            {shopInfo.seats}
          </InfoRow>
          <InfoRow icon={MapPin} label="住所">
            {shopInfo.address}
          </InfoRow>
          <InfoRow icon={Phone} label="お電話">
            <a
              href={`tel:${shopInfo.phone.replace(/-/g, '')}`}
              style={{ color: colors.accent, fontWeight: 500 }}
            >
              {shopInfo.phone}
            </a>
          </InfoRow>

          {/* SNS */}
          <div style={{ display: 'flex', gap: 20, marginTop: 28 }}>
            <a
              href={shopInfo.socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 44,
                height: 44,
                border: `1px solid rgba(212, 163, 115, 0.4)`,
                borderRadius: '50%',
                color: colors.sub,
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = colors.primary;
                e.currentTarget.style.color = colors.base;
                e.currentTarget.style.borderColor = colors.primary;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.color = colors.sub;
                e.currentTarget.style.borderColor = 'rgba(212, 163, 115, 0.4)';
              }}
            >
              <InstagramIcon size={18} strokeWidth={1.5} />
            </a>
            <a
              href={shopInfo.socialLinks.line}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LINE"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 44,
                height: 44,
                border: `1px solid rgba(212, 163, 115, 0.4)`,
                borderRadius: '50%',
                color: colors.sub,
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = colors.primary;
                e.currentTarget.style.color = colors.base;
                e.currentTarget.style.borderColor = colors.primary;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.color = colors.sub;
                e.currentTarget.style.borderColor = 'rgba(212, 163, 115, 0.4)';
              }}
            >
              <LineIcon size={18} />
            </a>
          </div>
        </motion.div>

        {/* 右: Googleマップ */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          style={{
            borderRadius: 4,
            overflow: 'hidden',
            boxShadow: '0 4px 24px rgba(92, 61, 46, 0.08)',
          }}
        >
          <iframe
            src={shopInfo.mapEmbedUrl}
            width="100%"
            height="400"
            style={{ border: 0, display: 'block' }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="店舗所在地"
          />
        </motion.div>
      </div>
    </section>
  );
}

/* ====================================================================
   CTAセクション: 電話ボタン（マグネティック効果付き）
   ==================================================================== */

function CTASection() {
  const btnRef = useRef(null);
  const magnetic = useMagneticEffect(btnRef, 0.25);
  const springX = useSpring(magnetic.x, { stiffness: 200, damping: 20 });
  const springY = useSpring(magnetic.y, { stiffness: 200, damping: 20 });
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.4, once: true });

  useEffect(() => {
    springX.set(magnetic.x);
    springY.set(magnetic.y);
  }, [magnetic.x, magnetic.y, springX, springY]);

  return (
    <section
      ref={ref}
      style={{
        padding: 'clamp(80px, 12vh, 140px) 24px',
        background: colors.accent,
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* 装飾SVG */}
      <svg
        style={{
          position: 'absolute',
          top: -1,
          left: 0,
          width: '100%',
          height: 80,
          fill: '#fff',
        }}
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
      >
        <path d="M0,80 C360,0 1080,0 1440,80 L1440,0 L0,0 Z" />
      </svg>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        <p
          style={{
            fontSize: '0.65rem',
            letterSpacing: '0.4em',
            color: colors.primary,
            marginBottom: 16,
          }}
        >
          RESERVATION
        </p>
        <h2
          style={{
            fontSize: 'clamp(1.4rem, 3vw, 2rem)',
            fontWeight: 400,
            letterSpacing: '0.18em',
            color: colors.base,
            marginBottom: 12,
          }}
        >
          ご予約・お問い合わせ
        </h2>
        <p
          style={{
            fontSize: '0.85rem',
            color: 'rgba(250, 246, 241, 0.7)',
            marginBottom: 40,
            lineHeight: 1.8,
          }}
        >
          お席のご予約はお電話にて承っております
        </p>

        <motion.a
          ref={btnRef}
          href={`tel:${shopInfo.phone.replace(/-/g, '')}`}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 12,
            padding: '18px 48px',
            background: colors.primary,
            color: colors.accent,
            borderRadius: 60,
            fontSize: '1rem',
            fontWeight: 500,
            letterSpacing: '0.12em',
            x: springX,
            y: springY,
          }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        >
          <Phone size={18} strokeWidth={1.5} />
          {shopInfo.phone}
        </motion.a>
      </motion.div>
    </section>
  );
}

/* ====================================================================
   フッター
   ==================================================================== */

function Footer() {
  return (
    <footer
      style={{
        padding: '40px 24px',
        background: colors.accent,
        borderTop: `1px solid rgba(212, 163, 115, 0.2)`,
        textAlign: 'center',
        color: 'rgba(250, 246, 241, 0.5)',
        fontSize: '0.7rem',
        letterSpacing: '0.15em',
      }}
    >
      <p>&copy; {new Date().getFullYear()} {siteConfig.name} — {siteConfig.nameEn}. All rights reserved.</p>
    </footer>
  );
}

/* ====================================================================
   トップへ戻るボタン（スクロール後に表示）
   ==================================================================== */

function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="トップへ戻る"
          style={{
            position: 'fixed',
            bottom: 32,
            right: 32,
            width: 44,
            height: 44,
            borderRadius: '50%',
            background: colors.primary,
            color: colors.base,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 16px rgba(92, 61, 46, 0.2)',
            zIndex: 90,
          }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <ArrowUp size={18} strokeWidth={1.5} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

/* ====================================================================
   メインアプリ
   ==================================================================== */

export default function App() {
  return (
    <>
      <Header />
      <HeroSection />

      {narrativeSections.map((section, i) => (
        <NarrativeSection key={section.id} data={section} index={i} />
      ))}

      <MenuSection />
      <InfoSection />
      <CTASection />
      <Footer />
      <BackToTop />
    </>
  );
}
