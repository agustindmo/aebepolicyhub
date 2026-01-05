import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  FileCheck, 
  AlertTriangle, 
  Search, 
  Globe, 
  Menu, 
  X, 
  CheckCircle, 
  AlertOctagon,
  Microscope,
  Leaf,
  ChevronRight,
  BookOpen,
  Scale,
  FileText,
  Copy,
  Download
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-[#051b09]/90 backdrop-blur-md border-b border-[#FAEFC9]/10' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-3 cursor-pointer">
            <div className="w-10 h-10 bg-[#FDBC49] rounded-full flex items-center justify-center text-[#051b09] font-serif font-bold text-lg">
              A
            </div>
            <span className="text-[#FAEFC9] font-serif font-bold text-xl tracking-wide">AEBE</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-[#FAEFC9]/80 font-sans">
            <a href="#objeto" className="hover:text-[#FDBC49] transition-colors">Objeto</a>
            <a href="#proceso" className="hover:text-[#FDBC49] transition-colors">Proceso</a>
            <a href="#norma" className="hover:text-[#FDBC49] transition-colors">Norma Escrita</a>
            <a href="#sanciones" className="hover:text-[#FDBC49] transition-colors">Sanciones</a>
          </div>

          <div className="md:hidden">
             <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-[#FAEFC9]">
               {mobileMenuOpen ? <X /> : <Menu />}
             </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#051b09] border-b border-[#FAEFC9]/10 absolute w-full p-6 flex flex-col space-y-4 shadow-xl">
           <a href="#objeto" onClick={() => setMobileMenuOpen(false)} className="text-[#FAEFC9] text-lg">Objeto</a>
           <a href="#proceso" onClick={() => setMobileMenuOpen(false)} className="text-[#FAEFC9] text-lg">Proceso</a>
           <a href="#norma" onClick={() => setMobileMenuOpen(false)} className="text-[#FAEFC9] text-lg">Norma Escrita</a>
           <a href="#sanciones" onClick={() => setMobileMenuOpen(false)} className="text-[#FAEFC9] text-lg">Sanciones</a>
        </div>
      )}
    </nav>
  );
};

const Hero = () => {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#051b09] pt-20">
      {/* Background Ambience */}
      <div className="absolute inset-0 z-0 opacity-40">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#0B3612] via-[#051b09] to-[#051b09]"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/hexellence.png')] opacity-5"></div>
      </div>
      
      {/* Abstract Shield Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#FDBC49]/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="z-10 text-center space-y-8 max-w-5xl px-4 animate-fade-in-up relative">
        <div className="inline-flex items-center gap-2 border border-[#84C99C]/30 rounded-full px-4 py-1 mb-4 backdrop-blur-sm bg-[#051b09]/50">
            <ShieldCheck size={14} className="text-[#84C99C]" />
            <span className="text-[#84C99C] font-medium tracking-wide text-xs uppercase font-sans">Protección Fitosanitaria</span>
        </div>
        
        <h1 className="text-5xl md:text-8xl font-serif font-bold text-[#FAEFC9] tracking-tight leading-[1.1]">
          Bioseguridad.<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FDBC49] to-[#e6a635]">Tu pasaporte al mundo.</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-[#FAEFC9]/70 font-sans font-light max-w-3xl mx-auto leading-relaxed">
          El nuevo <span className="text-white font-medium">Certificado de Conformidad de Bioseguridad (CCB)</span> es ahora el requisito habilitante obligatorio para obtener tu Certificado de Exportación.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
          <a href="#norma" className="bg-[#FAEFC9] hover:bg-white text-[#051b09] px-8 py-4 rounded-full text-lg font-bold transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(250,239,201,0.2)] flex items-center gap-2">
            Ver Norma Técnica <ChevronRight size={20} />
          </a>
        </div>
      </div>
    </div>
  );
};

const CoreConceptGrid = () => {
  return (
    <div id="objeto" className="bg-[#082210] py-32 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
             <h2 className="text-4xl md:text-6xl font-serif font-bold text-[#FAEFC9] mb-6">
              El Ecosistema de Protección.
            </h2>
            <p className="text-xl text-[#FAEFC9]/60 max-w-2xl font-sans">
                Una estructura de verificación robusta para blindar nuestra industria contra el FOC R4T.
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Main Card: The Link */}
          <div className="md:col-span-2 bg-[#0B3612] rounded-[2rem] p-10 overflow-hidden relative group border border-[#FAEFC9]/10 hover:border-[#FDBC49]/30 transition-all duration-500 h-[450px] flex flex-col justify-between">
            <div className="absolute inset-0 bg-gradient-to-br from-[#051b09] to-transparent z-0" />
            <div className="relative z-10">
                <div className="flex items-center gap-4 mb-6">
                    <div className="p-3 bg-[#FAEFC9]/10 rounded-xl text-[#FAEFC9]">
                        <FileCheck size={32} />
                    </div>
                    <ChevronRight className="text-[#FAEFC9]/30" />
                    <div className="p-3 bg-[#FDBC49] rounded-xl text-[#051b09]">
                        <Globe size={32} />
                    </div>
                </div>
              <h3 className="text-4xl font-serif font-bold text-[#FAEFC9] mb-4">Sin CCB no hay Exportación.</h3>
              <p className="text-[#FAEFC9]/70 text-lg max-w-md font-sans leading-relaxed">
                El Certificado de Conformidad de Bioseguridad (CCB) es el <strong className="text-[#FDBC49]">prerrequisito no negociable</strong> para la emisión del Certificado Fitosanitario de Exportación (CFE).
              </p>
            </div>
            
            {/* Abstract Diagram */}
            <div className="absolute bottom-0 right-0 p-8 opacity-20 transform translate-x-10 translate-y-10">
                <ShieldCheck size={200} className="text-[#84C99C]" />
            </div>
          </div>

          {/* Tall Card: The Threat */}
          <div className="md:row-span-2 bg-[#1a1a1a] rounded-[2rem] p-10 overflow-hidden relative group border border-red-500/20 hover:border-red-500/40 transition-all duration-500 flex flex-col">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-red-900/20 via-transparent to-transparent"></div>
            <div className="relative z-10 mt-auto">
              <div className="w-14 h-14 bg-red-500/10 rounded-2xl flex items-center justify-center mb-6 text-red-500">
                <Microscope size={32} />
              </div>
              <h3 className="text-3xl font-serif font-bold text-white mb-3">Objetivo: FOC R4T</h3>
              <p className="text-gray-400 font-sans leading-relaxed">
                Toda la norma gira en torno a verificar medidas técnicas específicas para prevenir el ingreso del <em>Fusarium oxysporum</em> f.sp. cubense Raza 4 Tropical.
              </p>
            </div>
          </div>

          {/* Card: OEC */}
          <div className="bg-[#0d4218] rounded-[2rem] p-8 border border-[#FAEFC9]/10 hover:bg-[#11521e] transition-colors flex flex-col justify-between h-[300px]">
            <div className="w-12 h-12 bg-[#84C99C]/10 rounded-xl flex items-center justify-center text-[#84C99C]">
                <Search size={24} />
            </div>
            <div>
              <h3 className="text-2xl font-serif font-bold text-[#FAEFC9] mb-2">Auditoría Externa</h3>
              <p className="text-[#FAEFC9]/60 text-sm font-sans">
                Verificación realizada exclusivamente por <strong>Organismos de Evaluación de la Conformidad (OEC)</strong> acreditados por el SAE.
              </p>
            </div>
          </div>

          {/* Card: Validity */}
          <div className="bg-[#FAEFC9] rounded-[2rem] p-8 border border-[#FAEFC9]/10 flex flex-col justify-center items-center text-center h-[300px] relative overflow-hidden group">
            <div className="absolute inset-0 bg-[#FDBC49]/10 transform scale-0 group-hover:scale-100 transition-transform duration-500 rounded-full origin-center"></div>
            <h3 className="text-7xl font-serif font-bold text-[#051b09] mb-2 relative z-10">1 Año</h3>
            <p className="text-[#051b09] font-medium font-sans relative z-10 tracking-widest uppercase text-sm">Vigencia del Certificado</p>
            <p className="text-[#051b09]/60 text-xs mt-4 relative z-10 max-w-[150px]">Renovación anual obligatoria mediante nueva inspección.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const ProcessSection = () => {
  return (
    <div id="proceso" className="bg-[#051b09] py-32 relative overflow-hidden">
        {/* Decorative Line */}
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#84C99C]/20 to-transparent"></div>

        <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-24">
                <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#FAEFC9] mb-6">
                    Ruta a la Conformidad
                </h2>
                <p className="text-[#FAEFC9]/60 text-lg font-sans">El proceso paso a paso para el productor de musáceas.</p>
            </div>

            <div className="relative">
                {/* Connecting Line Desktop */}
                <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-[#0B3612] -translate-y-1/2 z-0"></div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
                    {/* Step 1 */}
                    <div className="group">
                        <div className="bg-[#0B3612] border border-[#84C99C]/20 rounded-2xl p-8 h-full hover:-translate-y-2 transition-transform duration-300">
                            <div className="w-12 h-12 bg-[#051b09] rounded-full border border-[#84C99C] flex items-center justify-center text-[#84C99C] font-bold text-xl mb-6 shadow-[0_0_15px_rgba(132,201,156,0.2)]">1</div>
                            <h3 className="text-[#FAEFC9] font-serif font-bold text-xl mb-3">Designación Técnica</h3>
                            <p className="text-[#FAEFC9]/50 text-sm font-sans">La unidad de producción designa un responsable técnico para gestionar las medidas fitosanitarias.</p>
                        </div>
                    </div>

                    {/* Step 2 */}
                    <div className="group">
                         <div className="bg-[#0B3612] border border-[#84C99C]/20 rounded-2xl p-8 h-full hover:-translate-y-2 transition-transform duration-300">
                            <div className="w-12 h-12 bg-[#051b09] rounded-full border border-[#84C99C] flex items-center justify-center text-[#84C99C] font-bold text-xl mb-6 shadow-[0_0_15px_rgba(132,201,156,0.2)]">2</div>
                            <h3 className="text-[#FAEFC9] font-serif font-bold text-xl mb-3">Contratación OEC</h3>
                            <p className="text-[#FAEFC9]/50 text-sm font-sans">El productor contrata a un Organismo de Evaluación acreditado para realizar la verificación en campo.</p>
                        </div>
                    </div>

                    {/* Step 3 */}
                    <div className="group">
                         <div className="bg-[#0B3612] border border-[#84C99C]/20 rounded-2xl p-8 h-full hover:-translate-y-2 transition-transform duration-300">
                            <div className="w-12 h-12 bg-[#051b09] rounded-full border border-[#84C99C] flex items-center justify-center text-[#84C99C] font-bold text-xl mb-6 shadow-[0_0_15px_rgba(132,201,156,0.2)]">3</div>
                            <h3 className="text-[#FAEFC9] font-serif font-bold text-xl mb-3">Emisión CCB</h3>
                            <p className="text-[#FAEFC9]/50 text-sm font-sans">Si la evaluación es satisfactoria, el OEC emite el Certificado de Conformidad de Bioseguridad.</p>
                        </div>
                    </div>

                    {/* Step 4 */}
                    <div className="group">
                         <div className="bg-[#FAEFC9] border border-[#FAEFC9] rounded-2xl p-8 h-full hover:-translate-y-2 transition-transform duration-300 shadow-xl">
                            <div className="w-12 h-12 bg-[#051b09] rounded-full flex items-center justify-center text-[#FAEFC9] font-bold text-xl mb-6">4</div>
                            <h3 className="text-[#051b09] font-serif font-bold text-xl mb-3">Habilitación CFE</h3>
                            <p className="text-[#051b09]/70 text-sm font-sans">Con el CCB vigente, el sistema desbloquea la emisión del Certificado Fitosanitario de Exportación.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

const NormaWrittenSection = () => {
    const [activeTab, setActiveTab] = useState('norma'); // 'norma' | 'justificacion'

    return (
        <div id="norma" className="bg-[#0c2e17] py-24 px-4 sm:px-6 lg:px-8 border-t border-[#84C99C]/10">
            <div className="max-w-6xl mx-auto">
                {/* Section Header */}
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                    <div>
                        <div className="flex items-center gap-2 text-[#84C99C] font-sans font-bold uppercase tracking-wider text-xs mb-4">
                            <BookOpen size={14} /> Documentación Técnica
                        </div>
                        <h2 className="text-3xl md:text-5xl font-serif font-bold text-[#FAEFC9]">
                            Proyecto de Resolución
                        </h2>
                    </div>
                    
                    {/* Tabs Control */}
                    <div className="flex bg-[#051b09] p-1 rounded-xl border border-[#FAEFC9]/10">
                        <button 
                            onClick={() => setActiveTab('norma')}
                            className={`px-6 py-2 rounded-lg font-sans text-sm font-medium transition-all ${activeTab === 'norma' ? 'bg-[#FAEFC9] text-[#051b09]' : 'text-[#FAEFC9]/60 hover:text-[#FAEFC9]'}`}
                        >
                            Norma Escrita
                        </button>
                        <button 
                            onClick={() => setActiveTab('justificacion')}
                            className={`px-6 py-2 rounded-lg font-sans text-sm font-medium transition-all ${activeTab === 'justificacion' ? 'bg-[#FAEFC9] text-[#051b09]' : 'text-[#FAEFC9]/60 hover:text-[#FAEFC9]'}`}
                        >
                            Justificativo Técnico
                        </button>
                    </div>
                </div>

                {/* Content Area */}
                <div className="bg-[#FAEFC9] rounded-[2px] shadow-2xl overflow-hidden min-h-[600px] flex flex-col md:flex-row">
                    
                    {/* Sidebar / Context */}
                    <div className="bg-[#ebe0b7] w-full md:w-64 p-6 border-b md:border-b-0 md:border-r border-[#051b09]/10 flex flex-col gap-6">
                        <div>
                            <span className="text-xs font-bold text-[#051b09]/40 uppercase tracking-widest block mb-2">Estado</span>
                            <div className="inline-flex items-center gap-2 bg-[#84C99C] px-3 py-1 rounded text-[#051b09] text-xs font-bold uppercase">
                                <CheckCircle size={12} /> Proyecto Final
                            </div>
                        </div>
                        <div>
                            <span className="text-xs font-bold text-[#051b09]/40 uppercase tracking-widest block mb-2">Materia</span>
                            <p className="text-[#051b09] font-serif font-bold leading-tight">Bioseguridad Musáceas / FOC R4T</p>
                        </div>
                        <div className="mt-auto pt-6 border-t border-[#051b09]/10">
                            <span className="text-xs font-bold text-[#051b09]/40 uppercase tracking-widest block mb-2">Tipo de Norma</span>
                            <div className="flex items-center gap-2 text-[#051b09]">
                                <Scale size={16} />
                                <span className="text-sm font-medium">Resolución Técnica</span>
                            </div>
                        </div>
                    </div>

                    {/* Main Text Content */}
                    <div className="flex-1 p-8 md:p-12 overflow-y-auto max-h-[800px] bg-[#fffbf0] text-[#051b09]">
                        
                        {activeTab === 'norma' && (
                            <div className="animate-fade-in-up space-y-8">
                                <div className="border-b border-black/10 pb-6 mb-6 flex justify-between items-start">
                                    <h3 className="text-xl font-serif font-bold text-[#051b09] uppercase leading-relaxed max-w-2xl">
                                        Norma para la certificación de bioseguridad por organismos de evaluación de la conformidad como requisito habilitante para la exportación.
                                    </h3>
                                    <button className="text-[#84C99C] hover:text-[#051b09] transition-colors" title="Copiar texto">
                                        <Copy size={20} />
                                    </button>
                                </div>

                                <div className="prose prose-stone max-w-none font-serif text-[#051b09]/80">
                                    <div className="mb-8">
                                        <h4 className="font-bold text-black uppercase text-sm tracking-widest mb-4 border-l-4 border-[#FDBC49] pl-4">Título I: Del Objeto y Alcance</h4>
                                        <p className="mb-4"><strong className="text-black">Art. 1.- Objeto.</strong> Instituir el Certificado de Conformidad de Bioseguridad (CCB) como documento habilitante obligatorio para la obtención del Certificado Fitosanitario de Exportación (CFE). El CCB acredita el cumplimiento técnico de las medidas fitosanitarias para la prevención del ingreso del <em>Fusarium oxysporum</em> f.sp. cubense raza tropical (FOC R4T), verificado por terceros acreditados.</p>
                                        <p><strong className="text-black">Art. 2.- Ámbito.</strong> La presente resolución es de aplicación obligatoria para todos los productores de musáceas registrados en la Agencia.</p>
                                    </div>

                                    <div className="mb-8">
                                        <h4 className="font-bold text-black uppercase text-sm tracking-widest mb-4 border-l-4 border-[#FDBC49] pl-4">Título II: De la Estructura de Verificación</h4>
                                        <p className="mb-4"><strong className="text-black">Art. 3.- De los Organismos de Evaluación de la Conformidad (OEC).</strong> Los OEC serán los encargados de evaluar la conformidad de los productores de musáceas del cumplimiento de las medidas fitosanitarias. Deberán estar acreditados ante el SAE y registrados en la Agencia.</p>
                                        <p><strong className="text-black">Art. 4.- Responsabilidad del Productor.</strong> Las unidades de producción deberán designar un responsable técnico encargado de gestionar las medidas fitosanitarias, los cuales serán la base de la auditoría del OEC.</p>
                                    </div>

                                    <div className="mb-8">
                                        <h4 className="font-bold text-black uppercase text-sm tracking-widest mb-4 border-l-4 border-[#FDBC49] pl-4">Título III: Del Proceso y Vinculación</h4>
                                        <p className="mb-4"><strong className="text-black">Art. 5.- Proceso de Evaluación.</strong> Los productores deberán contratar a un OEC registrado. Si el cumplimiento es satisfactorio, el OEC emitirá el CCB, requisito para el CFE. Si se detectan incumplimientos, el OEC se abstendrá de emitir el certificado.</p>
                                        <p><strong className="text-black">Art. 6.- Vigencia.</strong> El Certificado de Conformidad de Bioseguridad (CCB) tendrá vigencia de un (1) año. La Agencia podrá realizar inspecciones de fiscalización aleatorias.</p>
                                    </div>

                                    <div>
                                        <h4 className="font-bold text-black uppercase text-sm tracking-widest mb-4 border-l-4 border-red-500 pl-4">Título IV: Régimen Sancionador</h4>
                                        <p className="mb-4"><strong className="text-black">Art. 7.- Infracciones de los OEC.</strong> Si un OEC emite un certificado con información falsa, la Agencia notificará al SAE y al Ministerio rector para sanciones de ley, sin perjuicio de la cancelación del registro.</p>
                                        <p><strong className="text-black">Art. 8.- Infracciones del Productor.</strong> El productor que incumpla medidas perderá su CCB, quedando inhabilitado para exportar, sin perjuicio de sanciones conforme a la Ley Orgánica de Sanidad Agropecuaria.</p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'justificacion' && (
                            <div className="animate-fade-in-up space-y-8">
                                <div className="border-b border-black/10 pb-6 mb-6">
                                    <h3 className="text-xl font-serif font-bold text-[#051b09] uppercase leading-relaxed">
                                        Justificativo Técnico y Legal
                                    </h3>
                                    <p className="text-[#051b09]/60 font-sans text-sm mt-2">Fundamentos para la emisión de la presente Resolución Técnica.</p>
                                </div>

                                <div className="grid grid-cols-1 gap-8">
                                    <div className="bg-white p-6 rounded-lg border border-[#051b09]/5 shadow-sm">
                                        <h4 className="font-bold text-[#84C99C] uppercase text-xs tracking-widest mb-3">01. La Amenaza</h4>
                                        <p className="font-serif text-lg leading-relaxed mb-4">
                                            La inminente amenaza del <em>Fusarium oxysporum</em> f.sp. cubense Raza 4 Tropical (FOC R4T) requiere elevar los estándares de control más allá de la autogestión.
                                        </p>
                                        <p className="font-sans text-sm text-[#051b09]/60">
                                            El ingreso de la plaga devastaría la industria bananera nacional, lo que justifica medidas extraordinarias de verificación preventiva.
                                        </p>
                                    </div>

                                    <div className="bg-white p-6 rounded-lg border border-[#051b09]/5 shadow-sm">
                                        <h4 className="font-bold text-[#FDBC49] uppercase text-xs tracking-widest mb-3">02. El Mecanismo: Tercerización Acreditada</h4>
                                        <p className="font-serif text-lg leading-relaxed mb-4">
                                            Imposibilidad operativa de la Agencia de auditar el 100% de predios simultáneamente.
                                        </p>
                                        <p className="font-sans text-sm text-[#051b09]/60">
                                            Se delega la verificación a Organismos de Evaluación de la Conformidad (OEC) acreditados bajo norma ISO/IEC 17065 o 17020, asegurando imparcialidad y cobertura técnica total.
                                        </p>
                                    </div>

                                    <div className="bg-white p-6 rounded-lg border border-[#051b09]/5 shadow-sm">
                                        <h4 className="font-bold text-[#051b09] uppercase text-xs tracking-widest mb-3">03. Vinculación Habilitante</h4>
                                        <p className="font-serif text-lg leading-relaxed mb-4">
                                            El Certificado de Conformidad (CCB) deja de ser un distintivo voluntario para convertirse en una llave de acceso al mercado.
                                        </p>
                                        <p className="font-sans text-sm text-[#051b09]/60">
                                            Jurídicamente, se establece una prelación normativa donde el cumplimiento fitosanitario es condición <em>sine qua non</em> para el ejercicio del derecho a exportar.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        )}

                    </div>
                </div>
                
                {/* Note about reform */}
                <div className="mt-4 text-center">
                    <p className="text-[#FAEFC9]/40 text-xs font-sans">
                        * Este documento constituye un Nuevo Proyecto de Normativa. No existen versiones previas derogadas para generar cuadro comparativo.
                    </p>
                </div>
            </div>
        </div>
    );
};

const SanctionsSection = () => {
    return (
        <div id="sanciones" className="bg-[#1a0505] text-[#FAEFC9] py-32 px-4 border-t border-red-900/30">
             <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
                <div className="w-full md:w-1/2">
                    <div className="inline-flex items-center gap-2 bg-red-500/10 border border-red-500/20 px-4 py-1 rounded-full text-red-400 text-xs font-bold uppercase tracking-wider mb-6">
                        <AlertOctagon size={14} /> Régimen Sancionador
                    </div>
                    <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-white">
                        Tolerancia Cero al Incumplimiento.
                    </h2>
                    <p className="text-white/60 text-lg font-sans leading-relaxed mb-8">
                        La integridad del sistema fitosanitario nacional es prioridad. Las fallas en la bioseguridad acarrean consecuencias inmediatas tanto para el organismo evaluador como para el productor.
                    </p>
                    
                    <div className="space-y-4">
                        <div className="flex items-start gap-4 p-4 bg-white/5 rounded-xl border border-white/5">
                            <AlertTriangle className="text-[#FDBC49] mt-1 shrink-0" />
                            <div>
                                <h4 className="font-bold text-[#FDBC49] font-serif">Al Productor</h4>
                                <p className="text-sm text-gray-400 font-sans">Pérdida inmediata del CCB e inhabilitación automática para exportar. Sanciones adicionales según Ley de Sanidad Agropecuaria.</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4 p-4 bg-white/5 rounded-xl border border-white/5">
                            <AlertTriangle className="text-red-400 mt-1 shrink-0" />
                            <div>
                                <h4 className="font-bold text-red-400 font-serif">Al OEC (Evaluador)</h4>
                                <p className="text-sm text-gray-400 font-sans">Si emite certificados falsos o inexactos: notificación al SAE, cancelación de registro en Agrocalidad y sanciones legales.</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="w-full md:w-1/2 flex justify-center">
                    <div className="relative">
                        <div className="absolute inset-0 bg-red-600/20 blur-[80px] rounded-full animate-pulse"></div>
                        <div className="bg-[#2a0a0a] border border-red-900/50 p-10 rounded-[2rem] relative z-10 max-w-sm text-center">
                            <div className="w-20 h-20 bg-red-600 rounded-full mx-auto flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(220,38,38,0.4)]">
                                <X size={40} className="text-white" />
                            </div>
                            <h3 className="text-2xl font-serif font-bold text-white mb-2">Revocatoria Automática</h3>
                            <p className="text-gray-400 text-sm font-sans">
                                "El productor que incumpla las medidas perderá su Certificado... quedando inhabilitado para exportar."
                            </p>
                            <div className="mt-6 pt-6 border-t border-white/10 text-xs text-gray-500 font-mono">
                                ART. 8 - NORMA TÉCNICA
                            </div>
                        </div>
                    </div>
                </div>
             </div>
        </div>
    )
}

const Footer = () => {
  return (
    <footer className="bg-[#020d04] pt-20 pb-10 border-t border-[#FAEFC9]/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-16">
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-3 mb-6">
                <div className="w-8 h-8 bg-[#FDBC49] rounded-full flex items-center justify-center text-[#051b09] font-serif font-bold text-sm">A</div>
                <span className="text-[#FAEFC9] font-serif font-bold text-xl">AEBE</span>
            </div>
            <p className="text-[#FAEFC9]/50 font-sans max-w-sm">
                Asociación de Exportadores de Banano del Ecuador. Comprometidos con la bioseguridad y la excelencia fitosanitaria.
            </p>
          </div>
        </div>
        
        <div className="border-t border-[#FAEFC9]/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
           <p className="text-xs text-[#FAEFC9]/30 font-sans">© 2025 AEBE. Todos los derechos reservados.</p>
           <div className="flex items-center gap-6">
              <span className="text-xs text-[#FAEFC9]/30 cursor-pointer hover:text-[#FAEFC9] font-sans">Privacidad</span>
              <span className="text-xs text-[#FAEFC9]/30 cursor-pointer hover:text-[#FAEFC9] font-sans">Legal</span>
           </div>
        </div>
      </div>
    </footer>
  );
};

const ProyectoBioseguridad = () => {
  return (
    <div className="min-h-screen bg-[#051b09] text-white selection:bg-[#84C99C] selection:text-[#051b09]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Playfair+Display:wght@400;600;700&display=swap');
        
        .font-serif { font-family: 'Playfair Display', serif; }
        .font-sans { font-family: 'DM Sans', sans-serif; }
        
        @keyframes fade-in-up {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
            animation: fade-in-up 1s ease-out forwards;
        }
      `}</style>
      
      <Navbar />
      <Hero />
      <CoreConceptGrid />
      <ProcessSection />
      <NormaWrittenSection />
      <SanctionsSection />
      
      {/* Final CTA */}
      <div className="bg-[#0B3612] py-20 text-center px-4">
         <Leaf className="w-12 h-12 text-[#84C99C] mx-auto mb-6" />
         <h2 className="text-3xl md:text-4xl text-[#FAEFC9] font-serif font-bold mb-6">Protege tu producción. Asegura tu exportación.</h2>
         <a href="https://docs.google.com/document/d/1wnnMkrsW_JcLh5C0RqdBDZE6FuhQFkQfpdLR7rgyUMU/edit?usp=sharing" target="_blank" rel="noopener noreferrer" className="bg-[#FDBC49] text-[#051b09] px-10 py-4 rounded-full font-bold hover:bg-[#ffe082] transition-colors text-lg shadow-lg inline-block">
            Ver Norma
         </a>
      </div>
      
      <Footer />
    </div>
  );
};

export default ProyectoBioseguridad;