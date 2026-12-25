import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight, ShieldCheck, Award, Users, Sparkles } from 'lucide-react';
import { Button } from '../common/Button';
import { LazyImage } from '../common/LazyImage';
import { IMAGES } from '../../utils/images';
import aboutImg from '../../assets/about_img.png';

/* ─── animation helpers ─── */
const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: (i = 0) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, delay: i * 0.1, ease: 'easeOut' }
    })
};

export const AboutSchool = () => {
    const pillars = [
        { title: "Academic Excellence", desc: "Rigorous global curriculum with 100% board distinction rates." },
        { title: "STEM & Innovation", desc: "Hands-on robotics, coding, and 3D printing laboratories." },
        { title: "Character & Values", desc: "Focusing on ethics, empathy, global citizenship, and discipline." },
        { title: "Sports & Creativity", desc: "Olympic-grade athletic facilities and vibrant arts academies." }
    ];

    return (
        <section className="pt-12 pb-8 sm:pt-20 sm:pb-12 bg-slate-50 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

                    {/* Left Column: Image Mosaic */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.6 }}
                        className="relative order-2 lg:order-1"
                    >
                        <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-4 border-white group">
                            <LazyImage
                                src={aboutImg}
                                alt="Apex Campus Life"
                                fallbackKeywords={['indian', 'school', 'campus']}
                                aspectRatio="h-100 sm:h-120 w-full"
                                className="group-hover:scale-105 transition-transform duration-700 absolute inset-0"
                            />
                            <div className="absolute inset-0 bg-linear-to-t from-slate-950/70 via-transparent to-transparent opacity-80 pointer-events-none" />
                        </div>

                        {/* Overlapping Floating Badge */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.4 }}
                            className="absolute -bottom-6 -right-1 sm:-right-4 z-20 bg-[#071F10] text-white p-3.5 sm:p-5 rounded-2xl shadow-xl max-w-[200px] sm:max-w-64 border border-emerald-900"
                        >
                            <div className="flex items-start gap-3">
                                <div className="p-2 sm:p-2.5 bg-[#166534] text-lime-400 rounded-xl shadow-inner border border-emerald-700 shrink-0">
                                    <Award className="w-5 h-5 sm:w-6 sm:h-6" />
                                </div>
                                <div>
                                    <h4 className="font-poppins text-lg sm:text-2xl font-black text-white">25+ <span className="text-lime-400 text-xs sm:text-base">Years</span></h4>
                                    <p className="font-inter text-[10px] sm:text-xs text-green-100/90 mt-0.5 leading-relaxed">Of Educational Leadership & Academic Glory</p>
                                </div>
                            </div>
                        </motion.div>

                        {/* Decorative background accent */}
                        <div className="absolute -top-8 -left-8 w-64 h-64 bg-[#166534]/10 rounded-full blur-3xl -z-10" />
                    </motion.div>

                    {/* Right Column: Content */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.6 }}
                        className="space-y-4 sm:space-y-6 lg:pl-6 order-1 lg:order-2"
                    >
                        <div>
                            <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1 sm:px-4 sm:py-1.5 rounded-full bg-[#F0FDF4] border border-green-200 text-[#166534] text-[10px] sm:text-xs font-bold uppercase tracking-wider mb-3 sm:mb-4 shadow-sm">
                                <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                                <span>About Apex International</span>
                            </div>

                            <h2 className="font-poppins text-xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
                                Where Passion Meets <span className="text-[#166534]">Purpose & Knowledge</span>
                            </h2>
                        </div>

                        <p className="font-inter text-slate-600 text-sm sm:text-lg leading-relaxed">
                            Founded with a vision to redefine modern schooling, Apex International combines world-class infrastructure with compassionate mentorship. We believe every child possesses unique genius waiting to be unlocked.
                        </p>

                        {/* Core Pillars List */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 pt-1 sm:pt-2">
                            {pillars.map((pillar, idx) => (
                                <motion.div
                                    key={idx}
                                    variants={fadeUp}
                                    initial="hidden"
                                    whileInView="visible"
                                    custom={idx}
                                    viewport={{ once: true }}
                                    className="flex items-start gap-3 sm:gap-4 p-4 sm:p-5 rounded-2xl bg-white shadow-sm hover:shadow-md border border-slate-100 hover:border-[#166534]/30 transition-all group"
                                >
                                    <div className="w-10 h-10 rounded-xl bg-[#F0FDF4] text-[#166534] flex items-center justify-center shrink-0 border border-green-100 group-hover:bg-[#166534] group-hover:text-white transition-colors">
                                        <CheckCircle2 className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h4 className="font-poppins font-bold text-slate-900 text-sm mb-1 group-hover:text-[#166534] transition-colors">{pillar.title}</h4>
                                        <p className="font-inter text-xs text-slate-500 leading-relaxed">{pillar.desc}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Action Buttons */}
                        <div className="pt-4 flex flex-wrap items-center gap-4">
                            <Button to="/about" variant="primary" size="lg" icon={ArrowRight}>
                                Discover Our Heritage
                            </Button>
                            <Button to="/facilities" variant="outline" size="lg">
                                Explore Campus
                            </Button>
                        </div>

                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default AboutSchool;
