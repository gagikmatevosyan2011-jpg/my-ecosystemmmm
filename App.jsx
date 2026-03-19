import React, { useState, useEffect } from 'react';
import { Leaf, Cpu, ArrowDown, Shield, Zap, Globe, BarChart3, Info, Plus, Minus, Maximize2 } from 'lucide-react';

const App = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const data = [
    { title: "Ծագումը", natural: "Ինքնածին էվոլյուցիա", artificial: "Մարդածին նախագծում", icon: <Globe className="w-6 h-6" /> },
    { title: "Էներգիա", natural: "Ֆոտոսինթեզի փակ շղթա", artificial: "Արտաքին տեխնիկական սնուցում", icon: <Zap className="w-6 h-6" /> },
    { title: "Բազմազանություն", natural: "Գենետիկական անսահմանություն", artificial: "Սահմանափակ մոնոկուլտուրա", icon: <Leaf className="w-6 h-6" /> },
    { title: "Կայունություն", natural: "Ինքնավերականգնվող", artificial: "Կախյալ կառավարում", icon: <Shield className="w-6 h-6" /> },
    { title: "Արդյունք", natural: "Էկոլոգիական հավասարակշռություն", artificial: "Թիրախային արտադրողականություն", icon: <BarChart3 className="w-6 h-6" /> },
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-stone-500/30 overflow-x-hidden">
      {/* Background Grid & Particles */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-20">
        <div className="absolute inset-0" style={{ 
          backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.05) 1px, transparent 0)',
          backgroundSize: '40px 40px' 
        }}></div>
      </div>

      {/* Hero Section with Large Imagery */}
      <section className="relative h-screen flex flex-col justify-center px-6 md:px-20 z-10 overflow-hidden">
        <div className="absolute right-0 top-0 w-1/2 h-full opacity-40 z-0 hidden lg:block">
            <img 
                src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=1500" 
                alt="[attachment_0](attachment)" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-transparent to-[#050505]"></div>
        </div>

        <div className="relative z-10">
          <div className="overflow-hidden">
            <span className="inline-block animate-pulse text-stone-500 mb-6 tracking-[0.5em] text-[10px] uppercase font-bold">
              Խնդրում ենք կայքն ուսումնասիրել հորիզոնական դիրքով
            </span>
          </div>
          <h1 className="text-[14vw] md:text-[10vw] leading-[0.85] font-black tracking-tighter uppercase mix-blend-difference">
            Էկո<br /><span className="text-stone-600">Համակարգ</span>
          </h1>
          <div className="flex flex-col md:flex-row md:items-end justify-between mt-12 gap-10">
            <p className="max-w-lg text-stone-400 text-xl font-light leading-relaxed border-l-2 border-stone-800 pl-8">
              Բնության անկրկնելի ճարտարապետությունը ընդդեմ մարդկային ինժեներական նորարարության։
            </p>
            <button 
              onClick={() => window.scrollTo({top: window.innerHeight, behavior: 'smooth'})}
              className="group flex items-center space-x-6 cursor-pointer"
            >
              <span className="text-[10px] tracking-[0.4em] uppercase text-stone-500 group-hover:text-white transition-colors">Բացահայտել</span>
              <div className="w-20 h-20 rounded-full border border-stone-800 flex items-center justify-center group-hover:scale-110 group-hover:border-white transition-all duration-500">
                <ArrowDown className="w-8 h-8 text-stone-300 group-hover:text-white" />
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* Massive Split Comparison with Images */}
      <section className="relative z-10 py-2">
        <div className="grid lg:grid-cols-2 gap-2 h-auto lg:h-[90vh]">
          {/* Natural Side */}
          <div className="relative group overflow-hidden flex items-end p-10 md:p-20">
            <div className="absolute inset-0 z-0">
                <img 
                    src="https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&q=80&w=1500" 
                    alt="" 
                    className="w-full h-full object-cover opacity-30 group-hover:opacity-50 group-hover:scale-105 transition-all duration-1000"
                />
            </div>
            <div className="relative z-10 w-full">
                <div className="flex items-center space-x-4 mb-8 text-stone-500">
                    <Leaf className="w-8 h-8" />
                    <span className="h-[1px] w-20 bg-stone-800"></span>
                    <span className="text-[10px] tracking-widest uppercase">Տեսակ Ա</span>
                </div>
                <h2 className="text-7xl font-light mb-6">Բնական</h2>
                <p className="text-stone-400 max-w-sm text-lg font-light leading-relaxed mb-10">
                    Միլիոնավոր տարիների էվոլյուցիայի արդյունք, որտեղ ամեն մի մասնիկ գտնվում է բացարձակ հավասարակշռության մեջ։
                </p>
                <div className="grid grid-cols-2 gap-4">
                    <div className="border border-white/10 p-4 backdrop-blur-md">
                        <span className="block text-[10px] uppercase text-stone-600 mb-2">Կարգավիճակ</span>
                        <span className="text-xs uppercase tracking-wider text-stone-300">Ինքնաբավ</span>
                    </div>
                    <div className="border border-white/10 p-4 backdrop-blur-md">
                        <span className="block text-[10px] uppercase text-stone-600 mb-2">Էներգիա</span>
                        <span className="text-xs uppercase tracking-wider text-stone-300">Անվերջ</span>
                    </div>
                </div>
            </div>
          </div>

          {/* Artificial Side */}
          <div className="relative group overflow-hidden flex items-end p-10 md:p-20 bg-stone-900/10 border-l border-white/5">
            <div className="absolute inset-0 z-0">
                <img 
                    src="https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?auto=format&fit=crop&q=80&w=1500" 
                    alt="[attachment_1](attachment)" 
                    className="w-full h-full object-cover opacity-20 group-hover:opacity-40 group-hover:scale-105 transition-all duration-1000"
                />
            </div>
            <div className="relative z-10 w-full">
                <div className="flex items-center space-x-4 mb-8 text-stone-500">
                    <Cpu className="w-8 h-8" />
                    <span className="h-[1px] w-20 bg-stone-800"></span>
                    <span className="text-[10px] tracking-widest uppercase">Տեսակ Բ</span>
                </div>
                <h2 className="text-7xl font-light mb-6">Արհեստական</h2>
                <p className="text-stone-400 max-w-sm text-lg font-light leading-relaxed mb-10">
                    Տեխնոլոգիական միջավայրեր՝ ստեղծված մարդու կողմից կոնկրետ տնտեսական և կենսական խնդիրներ լուծելու համար։
                </p>
                <div className="grid grid-cols-2 gap-4">
                    <div className="border border-white/10 p-4 backdrop-blur-md">
                        <span className="block text-[10px] uppercase text-stone-600 mb-2">Կարգավիճակ</span>
                        <span className="text-xs uppercase tracking-wider text-stone-300">Վերահսկելի</span>
                    </div>
                    <div className="border border-white/10 p-4 backdrop-blur-md">
                        <span className="block text-[10px] uppercase text-stone-600 mb-2">Էներգիա</span>
                        <span className="text-xs uppercase tracking-wider text-stone-300">Կախյալ</span>
                    </div>
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* Large Matrix Section */}
      <section className="relative z-10 py-40 px-6 md:px-24 max-w-[1600px] mx-auto">
        <div className="flex flex-col lg:flex-row items-baseline justify-between mb-32 gap-10">
          <div className="relative">
            <span className="text-[120px] font-black absolute -top-24 -left-10 text-white/[0.02] select-none">DATA</span>
            <h3 className="text-6xl font-light tracking-tighter">Վերլուծական <br /><span className="font-bold">Աշխատանք</span></h3>
          </div>
          <div className="max-w-md">
            <p className="text-stone-500 text-lg font-light leading-relaxed">
                Ես համեմատել եմ երկու համակարգերը՝ հիմնվելով էներգետիկ փոխանակության և կենսաբանական կայունության հիմնասյուների վրա։
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {data.map((item, index) => (
            <div 
              key={index} 
              className="group grid grid-cols-1 lg:grid-cols-12 items-center py-12 px-8 bg-white/[0.01] border border-white/5 hover:bg-white/[0.03] transition-all duration-700 rounded-lg"
            >
              <div className="lg:col-span-1 text-stone-600 group-hover:text-white transition-colors duration-500">
                {item.icon}
              </div>
              <div className="lg:col-span-3 mt-6 lg:mt-0">
                <span className="text-[10px] uppercase tracking-[0.4em] text-stone-700 block mb-1">Չափանիշ</span>
                <span className="text-2xl font-light tracking-tight text-stone-200">{item.title}</span>
              </div>
              <div className="lg:col-span-4 mt-8 lg:mt-0 lg:px-12 border-l border-white/5">
                <span className="text-[10px] uppercase tracking-[0.4em] text-emerald-900 block mb-2 font-bold">Բնական</span>
                <p className="text-stone-400 font-light text-lg group-hover:text-stone-200 transition-colors leading-relaxed">{item.natural}</p>
              </div>
              <div className="lg:col-span-4 mt-8 lg:mt-0 border-l border-white/5 lg:pl-12">
                <span className="text-[10px] uppercase tracking-[0.4em] text-blue-900 block mb-2 font-bold">Արհեստական</span>
                <p className="text-stone-400 font-light text-lg group-hover:text-stone-200 transition-colors leading-relaxed">{item.artificial}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Impact Image Section */}
      <section className="relative z-10 px-6 md:px-24 py-20 h-[60vh] flex items-center justify-center overflow-hidden">
        <img 
            src="https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&q=80&w=2000" 
            alt="" 
            className="absolute inset-0 w-full h-full object-cover opacity-20 grayscale"
        />
        <div className="relative text-center max-w-4xl px-6">
            <h4 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-8 italic">
                Հավասարակշռությունը <span className="text-stone-600">միակ ելքն է</span>
            </h4>
            <p className="text-stone-400 text-xl font-light leading-relaxed">
                Արհեստական համակարգերը պետք է ձգտեն բնականի կատարելությանը, իսկ բնականը պետք է պահպանվի որպես կյանքի հիմնական աղբյուր։
            </p>
        </div>
      </section>

      {/* Summary / Risks */}
      <section className="relative z-10 px-6 md:px-24 py-40">
        <div className="grid lg:grid-cols-3 gap-1">
          <div className="p-16 border border-white/5 bg-white/[0.02] backdrop-blur-xl">
             <Maximize2 className="w-12 h-12 text-stone-800 mb-10" />
             <h4 className="text-3xl font-bold mb-8 tracking-tighter">Խոցելի Կողմեր</h4>
             <p className="text-stone-500 font-light text-lg leading-relaxed">
               Արհեստական էկոհամակարգերը հանդիսանում են մարդկության պատասխանը ռեսուրսների սղությանը, սակայն դրանք երբեք չեն փոխարինի բնական միջավայրի գենետիկական խորությանը։
             </p>
          </div>
          <div className="lg:col-span-2 grid md:grid-cols-2 gap-1">
            <div className="p-16 border border-white/5 bg-white/[0.01] hover:bg-white/[0.03] transition-colors">
              <div className="flex items-center mb-8">
                <Minus className="w-4 h-4 mr-3 text-red-900" />
                <h5 className="text-[10px] uppercase tracking-widest text-stone-600 font-bold">Բնականի ռիսկերը</h5>
              </div>
              <p className="text-stone-400 font-light text-base leading-relaxed">Անկանխատեսելի արձագանք մարդածին ճնշմանը և կայունության կորուստ ինվազիվ տեսակների պատճառով։</p>
            </div>
            <div className="p-16 border border-white/5 bg-white/[0.01] hover:bg-white/[0.03] transition-colors">
              <div className="flex items-center mb-8">
                <Minus className="w-4 h-4 mr-3 text-red-900" />
                <h5 className="text-[10px] uppercase tracking-widest text-stone-600 font-bold">Արհեստականի ռիսկերը</h5>
              </div>
              <p className="text-stone-400 font-light text-base leading-relaxed">Ամբողջական կախվածություն արտաքին էներգետիկ աղբյուրներից և տեխնիկական սպասարկումից։</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
    </div>
  );
};

export default App;```

