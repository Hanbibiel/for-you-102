import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, Music, Heart, Sparkles, ChevronRight, ChevronLeft, Volume2, SkipBack, SkipForward } from 'lucide-react';

import babyOneMoreTime from './audio/Baby One More Time.mp3';
import backToMe from './audio/Back To Me.mp3';
import chestPain from './audio/Chest Pain.mp3';
import glueSong from './audio/Glue Song.mp3';
import hereWithMe from './audio/Here With Me.mp3';
import holdMeInYourArms from './audio/hold me in your arms.mp3';
import loveMeNot from './audio/Love Me Not.mp3';
import myLoveMineAllMine from './audio/My Love Mine All Mine.mp3';
import nobodyNew from './audio/Nobody New.mp3';
import ohneDich from './audio/Ohne dich.mp3';
import paparazzi from './audio/Paparazzi.mp3';
import sienna from './audio/Sienna.mp3';
import thePerfectPair from './audio/the perfect pair.mp3';
import ultraviolence from './audio/Ultraviolence.mp3';
import youngAndBeautiful from './audio/Young and Beautiful.mp3';

const baseReasons = [
    "Your bewitching eyes", "Your contagious laugh", 
    "Your bright smile", "How you make me laugh so easily",
    "Your sense of humour", "How easy it is to talk to you",
    "How you love me so much more than anyone else", "All the pretty and funny faces you make",
    "How you make me so damn horny", "Your sexy body (god i wanna eat you)",
    "Your hot and mommy voice", "The you make me feel so damn loved",
    "The way you care for me so deeply", "How loyal and honest you are with me",
    "The way you're excited to spend time with me", "The way you bully me with so much love hahaha",
    "Your caring and loving heart", "How hard you work even during your hardest days",
    "The way you show love and care even when you feel the worst", "Your sexy voice when you wake up",
    "How you rizz me up so randomly", "You're my family princess",
    "The way you make me want to share my life with you", "Your sexy taste in everything",
    "When you choose pfps for me", "How i look forward to you spamming me with tiktoks and sharing your things with me",
    "The way you do your best to support me", "The way you try even when you don't have any energy",
    "Your Presence", "When you speak Russian and Ukrainian to me",
    "How you're literally my type", "The way you give me attitude", 
    "When you remember small things about me", "When you get so jealous",
    "When you make a playlist for me", "The way you say Mwah and Why",
    "How you try to comfort me even when you don't know how to", "When we stay up late together",
    "The way we talk about everything and nothing", "When you make me roll my eyes so hard",
    "The way you share everything with me", "When you ask me how i feel",
    "The way you get shy and quiet when i tease you", "How you tease me when i'm in awkward places",
    "How random you are", "How you post your pics on TikTok and album to get my attention",
    "How close we feel to each other", "The way you sing (so damn lovely)",
    "The way you moan (uhrm)", "The lovely letters you write to me",
    "How cute you are when you're upset", "Your cool tattoos",
    "The way you say swear words in Russian", "Your cute taste (your cat phone case and shark slippers)",
    "Whenever you post a new tiktok", "How you rizz your friend so easily but get so shy with me",
    "How you listen to the songs i send you", "When you UwU for me in mlbb",
    "When you watch me play and give me so much love", "When you're ovulating",
    "All your different personalities", "How i feel so safe with you", 
    "When you rizz me with your bene, kag and mathilda", "How you play so damn good",
    "How you shower me with love out of nowhere", "When we watch movies together",
    "How much i love eyp (enjoying your presence)", "How you make me want to be a better person",
    "When you repeat the things i say", "How you're sometimes a mini version of me (mini burger mini drink)",
    "Your silky smooth hair", "Your beautiful hands and pretty nails",
    "How mysterious you can be", "How you send me random moments of your day",
    "Your empathy", "Your sensitivy and passionate love",
    "How we fight over who loves the other more", "When you share pictures of food with me",
    "The way you play the piano", "How brave you are",
    "How you're so sweet with me cold with others", "How you video call me when i go to the bathroom",
    "When you steal my emotes and stickers", "How you match recalls and emotes in ml with me",
    "When we matchy matchy everywhere", "How you still hold me even when we're upset at each other",
    "How we always fight for our love and relationship", "The way you actually listen to me when i speak",
    "Your good morning and goodnight texts", "The way you comfort me when im sad",
    "How we both love shawarma", "How you try to live and fight for us", 
    "There's no one like you", "How special you are",
    "When you make me feel handsome and not hiddeous", "How you accept me for who i am",
    "Your gorgeous face", "The way you look as you've been sculpted by Micheal Angelo",
    "You make me feel whole", "When you watch me stream for you and when you stream",
    "Your gifts and surprises", "The way you are"
];

let allReasons = [];
while(allReasons.length < 102) {
    allReasons = allReasons.concat(baseReasons);
}
allReasons = allReasons.slice(0, 102);

const REASONS_PER_PAGE = 8;
const TOTAL_PAGES = Math.ceil(allReasons.length / REASONS_PER_PAGE) + 2;

const SONGS = [
    { name: "Baby One More Time", url: babyOneMoreTime },
    { name: "Back To Me", url: backToMe },
    { name: "Chest Pain(I Love)", url: chestPain },
    { name: "Glue Song", url: glueSong },
    { name: "Here With Me", url: hereWithMe },
    { name: "hold me in your arms", url: holdMeInYourArms },
    { name: "Love Me Not", url: loveMeNot },
    { name: "My Love Mine All Mine", url: myLoveMineAllMine },
    { name: "Nobody New", url: nobodyNew },
    { name: "Ohne dich", url: ohneDich },
    { name: "Paparazzi", url: paparazzi },
    { name: "Sienna", url: sienna },
    { name: "the perfect pair", url: thePerfectPair },
    { name: "Ultraviolence", url: ultraviolence },
    { name: "Young and Beautiful", url: youngAndBeautiful }
];

const RealisticPetal = ({ id }) => {
    const initialX = useMemo(() => Math.random() * 100, []);
    const size = useMemo(() => Math.random() * 12 + 14, []);
    const duration = useMemo(() => Math.random() * 8 + 6, []);
    const delay = useMemo(() => Math.random() * 10, []);
    const color = useMemo(() => {
        const colors = ['#ffb7b2', '#ffcbf2', '#f3c4fb', '#e2ece9', '#ffdfdf', '#ffe5ec'];
        return colors[Math.floor(Math.random() * colors.length)];
    }, []);

    return (
        <motion.div
            className="absolute pointer-events-none z-0"
            initial={{ 
                y: '-10vh', 
                x: `${initialX}vw`, 
                rotateX: 0, 
                rotateY: 0, 
                rotateZ: Math.random() * 360,
                opacity: 0 
            }}
            animate={{
                y: '110vh',
                x: `${initialX + (Math.sin(initialX) * 15)}vw`,
                rotateX: [0, 360, 720],
                rotateY: [0, 360, 720],
                rotateZ: [0, 180, 360, 540],
                opacity: [0, 0.9, 0.9, 0]
            }}
            transition={{
                duration: duration,
                ease: "easeInOut",
                repeat: Infinity,
                delay: delay
            }}
            style={{ filter: 'drop-shadow(0px 4px 6px rgba(255, 183, 178, 0.3))' }}
        >
            <svg width={size} height={size * 1.3} viewBox="0 0 30 40" xmlns="http://www.w3.org/2000/svg">
                <path 
                    d="M15 0 C28 10 32 25 22 35 C12 42 2 30 5 15 C8 5 15 0 15 0 Z" 
                    fill={color} 
                    fillOpacity="0.85"
                />
            </svg>
        </motion.div>
    );
};

const Page = ({ children, index, currentPage, isCover = false, isBackCover = false }) => {
    const isFlipped = index < currentPage;

    let zIndex = 10;
    if (isFlipped) {
        zIndex = index + 1;
    } else {
        zIndex = TOTAL_PAGES - index;
    }

    return (
        <motion.div
            className="absolute top-0 right-0 w-1/2 h-full origin-left cursor-pointer preserve-3d shadow-[0_15px_35px_rgba(100,50,80,0.15)] rounded-r-2xl"
            initial={false}
            animate={{
                rotateY: isFlipped ? -180 : 0,
                zIndex: zIndex,
            }}
            transition={{
                type: "spring",
                stiffness: 45,
                damping: 18,
                mass: 1.2
            }}
            style={{ transformStyle: 'preserve-3d' }}
        >
            {/* Front Face */}
            <div 
                className={`absolute inset-0 backface-hidden overflow-hidden rounded-r-2xl flex flex-col bg-[#fffefc] border-r border-[#f3e8df] ${isCover ? 'bg-gradient-to-br from-[#ffb7b2] to-[#ff9aa2] border-none' : ''}`}
                style={{ transform: 'translateZ(1px)' }}
            >
                <div className="absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-black/15 via-black/5 to-transparent pointer-events-none z-20" />
                
                {isCover && (
                     <div className="absolute inset-0 opacity-25 z-0 bg-[radial-gradient(circle,_#fff_2px,_transparent_2px)] bg-[length:28px_28px] border-8 border-white/30 rounded-r-2xl m-3"/>
                )}

                <div className="relative z-10 h-full flex flex-col">
                    {children.front}
                </div>
            </div>

            {/* Back Face */}
            <div 
                className={`absolute inset-0 backface-hidden overflow-hidden rounded-l-2xl flex flex-col bg-[#fffefc] border-l border-[#f3e8df] ${isBackCover ? 'bg-gradient-to-br from-[#ff9aa2] to-[#ffb7b2] border-none' : 'bg-[#fffbf7]'}`}
                style={{ 
                    transform: 'rotateY(180deg) translateZ(1px)',
                    backgroundImage: !isBackCover ? 'radial-gradient(circle, rgba(255,183,178,0.12) 1.5px, transparent 1.5px)' : 'none',
                    backgroundSize: '24px 24px'
                }}
            >
                <div className="absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-black/15 via-black/5 to-transparent pointer-events-none z-20" />
                
                {isBackCover && (
                     <div className="absolute inset-0 opacity-25 z-0 bg-[radial-gradient(circle,_#fff_2px,_transparent_2px)] bg-[length:28px_28px] border-8 border-white/30 rounded-l-2xl m-3"/>
                )}

                <div className="relative z-10 h-full flex flex-col">
                     {children.back}
                </div>
            </div>
        </motion.div>
    );
};

export default function App() {
    const [currentPage, setCurrentPage] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentSongIndex, setCurrentSongIndex] = useState(0);
    const audioRef = useRef(null);

    const currentSong = SONGS[currentSongIndex].url;

    const petals = useMemo(() => {
        return Array.from({ length: 32 }).map((_, i) => ({ id: i }));
    }, []);

    useEffect(() => {
        if (isPlaying && audioRef.current) {
            audioRef.current.play().catch(e => console.log("Audio play failed:", e));
        } else if (audioRef.current) {
            audioRef.current.pause();
        }
    }, [isPlaying, currentSongIndex]);

    const toggleAudio = () => setIsPlaying(!isPlaying);

    const handleNextSong = () => {
        setCurrentSongIndex((prevIndex) => (prevIndex + 1) % SONGS.length);
        if (!isPlaying) setIsPlaying(true);
    };

    const handlePrevSong = () => {
        setCurrentSongIndex((prevIndex) => (prevIndex - 1 + SONGS.length) % SONGS.length);
        if (!isPlaying) setIsPlaying(true);
    };
    
    const handleInteraction = () => {
         if (!isPlaying && audioRef.current && audioRef.current.paused) {
             setIsPlaying(true);
         }
    };

    const turnNext = () => {
        handleInteraction();
        if (currentPage < TOTAL_PAGES - 1) {
            setCurrentPage(prev => prev + 1);
        }
    };

    const turnPrev = () => {
        if (currentPage > 0) {
            setCurrentPage(prev => prev - 1);
        }
    };

    let bookTransform = 'translateX(0%) rotateY(0deg) rotateX(3deg)';
    if (currentPage === 0) {
        bookTransform = 'translateX(25%) rotateY(-4deg) rotateX(3deg)';
    } else if (currentPage === TOTAL_PAGES - 1) {
        bookTransform = 'translateX(-25%) rotateY(4deg) rotateX(3deg)';
    }

    const renderFrontCover = () => (
        <div className="h-full w-full flex flex-col justify-center items-center p-6 md:p-8 bg-white/10" onClick={turnNext}>
            <motion.div 
                className="border-2 border-white/70 p-6 md:p-8 rounded-3xl shadow-xl backdrop-blur-md bg-white/35 text-center max-w-md w-full"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
                <div className="w-16 h-16 md:w-20 md:h-20 bg-white/80 rounded-full flex items-center justify-center mx-auto mb-5 shadow-inner">
                    <Heart className="w-8 h-8 md:w-10 md:h-10 text-pink-500 fill-pink-500 animate-pulse" />
                </div>
                <h1 className="font-['Caveat'] text-4xl md:text-6xl font-bold text-pink-800 leading-tight mb-2 drop-shadow-sm">
                    102 Reasons
                </h1>
                <h2 className="font-['Caveat'] text-2xl md:text-3xl text-pink-700 font-semibold drop-shadow-sm">Why I Love You</h2>
                <div className="mt-6 md:mt-8 flex items-center justify-center gap-2 text-pink-900 font-bold uppercase tracking-widest text-xs md:text-sm bg-white/90 inline-flex px-5 py-2.5 rounded-full shadow-sm">
                    Open Book <ChevronRight className="w-4 h-4 text-pink-600" />
                </div>
            </motion.div>
        </div>
    );

    const renderInnerCoverText = (text, isRightSide) => (
        <div 
            className={`h-full flex items-center justify-center p-8 md:p-12 relative overflow-hidden ${isRightSide ? 'pl-12 pr-8 md:pl-14 md:pr-10' : 'pl-8 pr-12 md:pl-10 md:pr-14'}`}
            onClick={isRightSide ? turnNext : turnPrev}
        >
            <motion.h3 
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="font-['Caveat'] text-3xl md:text-5xl text-pink-400 text-center transform -rotate-2 leading-relaxed font-bold drop-shadow-sm"
            >
                {text}
            </motion.h3>
            <Sparkles className="absolute top-10 right-10 text-pink-300 w-8 h-8 opacity-60 animate-bounce" />
            <Sparkles className="absolute bottom-10 left-10 text-pink-300 w-6 h-6 opacity-60" style={{animation: 'bounce 2.5s infinite 1s'}}/>
        </div>
    );

    const renderBackCover = () => (
        <div className="h-full flex items-center justify-center bg-white/10 p-6 md:p-8" onClick={turnPrev}>
            <div className="text-center backdrop-blur-md bg-white/25 p-6 md:p-8 rounded-3xl border border-white/40 shadow-lg">
                <div className="w-12 h-12 md:w-14 md:h-14 bg-white/80 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Heart className="w-6 h-6 md:w-7 md:h-7 text-white fill-white drop-shadow" />
                </div>
                <p className="font-sans text-white text-sm md:text-base font-bold tracking-widest uppercase drop-shadow">Made with All My Love</p>
                <div className="mt-5 flex items-center justify-center gap-2 text-white font-bold uppercase tracking-wider text-xs bg-black/10 px-4 py-2 rounded-full inline-flex">
                     <ChevronLeft className="w-4 h-4" /> Start Over
                </div>
            </div>
        </div>
    );

    const renderReasons = (startIndex, isRightSide) => {
        const reasons = allReasons.slice(startIndex, startIndex + REASONS_PER_PAGE);
        if(reasons.length === 0) return <div className="h-full" onClick={isRightSide ? turnNext : turnPrev} />;

        const spinePaddingClass = isRightSide 
            ? 'pl-11 pr-5 md:pl-14 md:pr-8'
            : 'pl-5 pr-11 md:pl-8 md:pr-14';

        return (
            <div 
                className={`h-full flex flex-col justify-between py-6 md:py-8 relative group cursor-pointer ${spinePaddingClass}`}
                onClick={isRightSide ? turnNext : turnPrev}
            >
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <Heart className="w-48 h-48 md:w-56 md:h-56 text-pink-100 fill-pink-50/50 opacity-30" />
                </div>
                
                <div className="flex justify-between items-center text-[10px] md:text-xs font-semibold text-pink-400 uppercase tracking-widest border-b border-pink-100/80 pb-2 z-10">
                    <span>Reasons #{startIndex + 1} - #{Math.min(startIndex + REASONS_PER_PAGE, 102)}</span>
                    <span className="font-['Caveat'] text-base md:text-lg text-pink-500 capitalize">Our Story</span>
                </div>

                <div className="flex-1 flex flex-col justify-evenly my-2 z-10 w-full overflow-hidden">
                    {reasons.map((reason, idx) => {
                        const num = startIndex + idx + 1;
                        return (
                            <motion.div 
                                key={num}
                                whileHover={{ scale: 1.01, x: 4 }}
                                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                                className="flex items-center bg-white/50 hover:bg-white/80 px-3 py-1.5 md:py-2 rounded-lg transition-colors shadow-sm border border-pink-100/60 my-0.5"
                            >
                                <span className="font-['Caveat'] text-lg md:text-2xl text-pink-500 font-bold mr-3 min-w-[32px] text-right flex-shrink-0">
                                    #{num}
                                </span>
                                <span className="font-['Caveat'] text-base md:text-xl lg:text-2xl text-[#4a3540] leading-snug break-words flex-1">
                                    {reason}
                                </span>
                            </motion.div>
                        );
                    })}
                </div>
                
                <div className="flex justify-between items-center text-[10px] md:text-xs font-semibold text-pink-400/80 uppercase tracking-wider border-t border-pink-100/80 pt-2 z-10">
                    <span>{isRightSide ? 'Click right page to turn' : 'Click left page to go back'}</span>
                    <span className="flex items-center gap-1 bg-pink-50/90 px-2.5 py-1 rounded-full text-pink-600 border border-pink-100">
                        {isRightSide ? <><span className="hidden sm:inline">Next</span> <ChevronRight className="w-3 h-3" /></> : <><ChevronLeft className="w-3 h-3" /> <span className="hidden sm:inline">Prev</span></>}
                    </span>
                </div>
            </div>
        );
    };

    const buildPages = () => {
        const pageComponents = [];
        const numInnerSheets = Math.ceil(allReasons.length / (REASONS_PER_PAGE * 2));

        pageComponents.push(
            <Page key="cover" index={0} currentPage={currentPage} isCover={true}>
                {{
                    front: renderFrontCover(),
                    back: renderInnerCoverText("Welcome to my heart...", false)
                }}
            </Page>
        );

        for (let i = 0; i < numInnerSheets; i++) {
            const frontStart = i * 2 * REASONS_PER_PAGE;
            const backStart = (i * 2 + 1) * REASONS_PER_PAGE;
            
            pageComponents.push(
                <Page key={`sheet-${i+1}`} index={i+1} currentPage={currentPage}>
                    {{
                        front: renderReasons(frontStart, true),
                        back: renderReasons(backStart, false)
                    }}
                </Page>
            );
        }

        pageComponents.push(
            <Page key="back-cover" index={numInnerSheets + 1} currentPage={currentPage} isBackCover={true}>
                {{
                    front: renderInnerCoverText("...and a million more reasons to come. ❤️", true),
                    back: renderBackCover()
                }}
            </Page>
        );

        return pageComponents;
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-[#fcf5f7] via-[#f7ebf0] to-[#f2dfe7] overflow-hidden font-sans relative flex flex-col">
            <link
            rel="stylesheet"
             href="https://fonts.googleapis.com/css2?family=Caveat:wght@400;600;700&family=Quicksand:wght@400;500;600;700&display=swap"
            />
            <style dangerouslySetInnerHTML={{__html: `
                .preserve-3d { transform-style: preserve-3d; }
                .backface-hidden { backface-visibility: hidden; }
                body { font-family: 'Quicksand', sans-serif; }
            `}} />

            <audio ref={audioRef} loop src={currentSong} />

            <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
                {petals.map((petal, index) => (
                    <RealisticPetal key={index} id={index} />
                ))}
            </div>

            {/* Top Navigation & Audio Control Bar */}
            <header className="fixed top-0 left-0 w-full z-50 p-4 sm:p-5 flex justify-center items-center bg-white/80 backdrop-blur-xl border-b border-pink-100 shadow-sm">
                <div className="flex items-center gap-2">
                    {/* Previous Song Button */}
                    <motion.button 
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: 0.94 }}
                        onClick={handlePrevSong}
                        className="w-9 h-9 rounded-full bg-white/90 border border-pink-200 text-pink-600 flex justify-center items-center shadow-sm hover:bg-white transition-all cursor-pointer"
                        title="Previous song"
                    >
                        <SkipBack className="w-4 h-4" />
                    </motion.button>

                    {/* Play / Pause Button */}
                    <motion.button 
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: 0.94 }}
                        onClick={toggleAudio}
                        className="w-10 h-10 md:w-11 md:h-11 rounded-full bg-gradient-to-tr from-pink-500 to-rose-400 text-white flex justify-center items-center shadow-md hover:shadow-lg transition-all cursor-pointer"
                        title={isPlaying ? "Pause music" : "Play romantic background music"}
                    >
                        {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
                    </motion.button>

                    {/* Next Song Button */}
                    <motion.button 
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: 0.94 }}
                        onClick={handleNextSong}
                        className="w-9 h-9 rounded-full bg-white/90 border border-pink-200 text-pink-600 flex justify-center items-center shadow-sm hover:bg-white transition-all cursor-pointer"
                        title="Next song"
                    >
                        <SkipForward className="w-4 h-4" />
                    </motion.button>

                    {/* Track Dropdown */}
                    <div className="relative flex items-center ml-2">
                        <Music className="w-4 h-4 absolute left-3.5 text-pink-500 pointer-events-none" />
                        <select 
                            value={currentSongIndex}
                            onChange={(e) => {
                                setCurrentSongIndex(Number(e.target.value));
                                if (!isPlaying) setIsPlaying(true);
                            }}
                            className="appearance-none bg-white/90 border border-pink-200 text-pink-900 text-xs md:text-sm rounded-full focus:ring-2 focus:ring-pink-400 focus:border-pink-400 block pl-9 pr-8 py-2 outline-none shadow-sm font-semibold cursor-pointer transition-all hover:bg-white"
                        >
                            {SONGS.map((song, idx) => (
                                <option key={song.url} value={idx}>{song.name}</option>
                            ))}
                        </select>
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2.5 text-pink-500">
                            <Volume2 className="w-3.5 h-3.5 opacity-70" />
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Interactive Book Canvas */}
            <main className="flex-1 flex justify-center items-center p-4 pt-24 pb-12 w-full perspective-[2200px] z-10">
                <motion.div 
                    className="relative w-[94vw] max-w-[1040px] aspect-[1.35] md:aspect-[1.5] preserve-3d"
                    animate={{ transform: bookTransform }}
                    transition={{ type: "spring", stiffness: 40, damping: 22 }}
                >
                    <div className="absolute top-0 bottom-0 left-1/2 w-8 -ml-4 bg-gradient-to-r from-black/10 via-black/20 to-black/10 rounded-full z-0 opacity-40 pointer-events-none" />
                    
                    {buildPages()}
                </motion.div>
            </main>
        </div>
    );
}