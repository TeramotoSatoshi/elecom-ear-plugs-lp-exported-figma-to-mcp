import { useState } from 'react';
import svgPaths from "./imports/svg-6gtggy2laj";
import imgADigitalImageShowcasesABackgroundWithAClea2 from "figma:asset/5a603f57ecb39f6284003ff7279ec97bc8d6baa2.png";
import imgChatGptImage20258110212561 from "figma:asset/6929835d2c9a2335cb9a3e6d71956ee9045fdce5.png";
import imgAPhotographCapturesAYoungWomanWithLightTo1 from "figma:asset/f2e0e845d3588d725172780402309eb545acff48.png";
import imgHcslEp01Wh391 from "figma:asset/7f80f1544dca9d9ced29a894f7bfcaf3243e97b1.png";
import imgChatGptImage20258110212562 from "figma:asset/409a61aff1194dfbc0b10a7a1027894d21d6b65c.png";
import imgHcslEp01Be44Transparent1 from "figma:asset/054e34dd631b755b660698a5146ea967626c9abf.png";
import imgRectangle from "figma:asset/5ad1887464a180deb378734157d8c73615c1aff9.png";
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { UseCase } from './components/UseCase';

import { UsersVoice } from './components/UsersVoice';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <Features />
        <UseCase />
        <UsersVoice />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}