import { useState, useRef, useCallback, useEffect } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/esm/Page/AnnotationLayer.css';
import 'react-pdf/dist/esm/Page/TextLayer.css';

// Configurar worker do PDF.js
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

export default function HomePage() {
  const [zoom, setZoom] = useState(100);
  const [showSidebar, setShowSidebar] = useState(true);
  const [showIESModal, setShowIESModal] = useState(false);
  const [showCursoModal, setShowCursoModal] = useState(false);
  const [showDiplomadoPanel, setShowDiplomadoPanel] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [numPages, setNumPages] = useState<number>(2);
  const viewerRef = useRef<HTMLDivElement>(null);

  // Arquivo PDF da pasta public
  const pdfUrl = '/pdfDiploma.pdf';

  const handleZoomIn = () => {
    if (zoom < 200) setZoom(zoom + 10);
  };

  const handleZoomOut = () => {
    if (zoom > 50) setZoom(zoom - 10);
  };

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNextPage = () => {
    if (currentPage < numPages) setCurrentPage(currentPage + 1);
  };

  const handlePageInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value);
    if (val >= 1 && val <= numPages) {
      setCurrentPage(val);
    }
  };

  const handleFullscreen = useCallback(() => {
    if (!isFullscreen) {
      if (viewerRef.current?.requestFullscreen) {
        viewerRef.current.requestFullscreen();
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
  }, [isFullscreen]);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const handleDownload = async () => {
    setIsDownloading(true);
    try {
      const response = await fetch(pdfUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'pdfDiploma.pdf';
      link.click();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Erro ao baixar PDF:', error);
    } finally {
      setIsDownloading(false);
    }
  };

  const onDocumentLoadSuccess = ({ numPages }: { numPages: number }) => {
    setNumPages(numPages);
  };

  // Dados da IES Emissora
  const dadosIES = {
    nome: "Faculdade Esamc Sorocaba - ESAMC",
    codigoMEC: "1561",
    cnpj: "03363565000121",
    endereco: {
      logradouro: "Doutor Arthur Gomes",
      numero: "51",
      cep: "18035490",
      bairro: "Centro",
      municipio: "Sorocaba",
      codigoMunicipio: "3552205",
      uf: "SP"
    },
    credenciamento: {
      tipo: "Portaria",
      numero: "1544",
      data: "29/09/2000",
      secao: "1",
      pagina: "14",
      dataPublicacao: "04/10/2000"
    },
    renovacaoRecredenciamento: {
      numeroProcesso: "202016881",
      tipoProcesso: "Renovação de Recredenciamento",
      dataCadastro: "12/08/2020",
      dataProtocolo: "06/10/2020"
    }
  };

  // Dados Mantenedora
  const dadosMantenedora = {
    razaoSocial: "ATHON ENSINO SUPERIOR LTDA",
    cnpj: "03363565000121",
    endereco: {
      logradouro: "Doutor Arthur Gomes",
      numero: "51",
      bairro: "Centro",
      cep: "18035490",
      municipio: "Sorocaba",
      codigoMunicipio: "3552205",
      uf: "SP"
    }
  };

  // Dados do Curso
  const dadosCurso = {
    nome: "Superior de Tecnologia em Design Gráfico",
    codigoEMEC: "0211D01",
    tituloConferido: "Tecnólogo",
    grauConferido: "Tecnólogo",
    endereco: {
      logradouro: "Doutor Arthur Gomes",
      numero: "51",
      bairro: "Centro",
      cep: "18035490",
      municipio: "Sorocaba",
      codigoMunicipio: "3552205",
      uf: "SP"
    },
    autorizacao: {
      tipo: "Portaria",
      numero: "1",
      data: "02/01/2007",
      dataPublicacao: "04/01/2007"
    },
    reconhecimento: {
      tipo: "Portaria",
      numero: "145",
      data: "21/02/2011",
      dataPublicacao: "22/02/2011"
    },
    renovacaoReconhecimento: {
      tipo: "Portaria",
      numero: "151",
      data: "21/06/2023",
      veiculoPublicacao: "D.O.U.",
      secao: "1",
      pagina: "39",
      dataPublicacao: "23/06/2023",
      numeroDOU: "118"
    }
  };

  // Dados do Diplomado
  const dadosDiplomado = {
    nome: "Breno Teixeira Giacomeli Wiltemburg",
    nacionalidade: "Brasileira",
    naturalidade: "Ribeirão Preto",
    codigo: "4356750",
    uf: "SP",
    cpf: "41640210806",
    rg: "45599707-X/SSP",
    dataNascimento: "17/03/1994",
    sexo: "Masculino"
  };

  return (
    <div className="min-h-screen bg-white relative">
      {/* Barra Superior do Diplomado */}
      <div className="bg-[#41e0c0]">
        {/* Conteúdo do Painel */}
        {showDiplomadoPanel && (
          <div className="px-6 pt-4 pb-3">
            <div className="flex items-start justify-between gap-6">
              <div className="flex-1">
                <h2 className="text-white font-semibold text-base mb-3">{dadosDiplomado.nome}</h2>
                <div className="grid grid-cols-4 gap-x-6 gap-y-2 text-sm">
                  <div className="flex flex-col">
                    <span className="text-white/60 text-xs mb-0.5">Nacionalidade:</span>
                    <span className="text-white">{dadosDiplomado.nacionalidade}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-white/60 text-xs mb-0.5">Naturalidade:</span>
                    <span className="text-white">{dadosDiplomado.naturalidade}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-white/60 text-xs mb-0.5">Código:</span>
                    <span className="text-white">{dadosDiplomado.codigo}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-white/60 text-xs mb-0.5">UF:</span>
                    <span className="text-white">{dadosDiplomado.uf}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-white/60 text-xs mb-0.5">CPF:</span>
                    <span className="text-white">{dadosDiplomado.cpf}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-white/60 text-xs mb-0.5">RG:</span>
                    <span className="text-white">{dadosDiplomado.rg}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-white/60 text-xs mb-0.5">Data de Nascimento:</span>
                    <span className="text-white">{dadosDiplomado.dataNascimento}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-white/60 text-xs mb-0.5">Sexo:</span>
                    <span className="text-white">{dadosDiplomado.sexo}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 bg-white/10 px-3 py-2 rounded shrink-0">
                <i className="ri-shield-check-fill text-white text-base w-4 h-4 flex items-center justify-center"></i>
                <div className="flex flex-col">
                  <span className="text-white/60 text-[10px] uppercase">Status</span>
                  <span className="text-white font-semibold text-sm">ATIVO</span>
                </div>
              </div>
            </div>
          </div>
        )}
        {/* Toggle Button */}
        <div className="flex items-center justify-center py-1">
          <button
            onClick={() => setShowDiplomadoPanel(!showDiplomadoPanel)}
            className="text-white/60 hover:text-white transition-colors cursor-pointer"
          >
            <i className={`ri-arrow-${showDiplomadoPanel ? 'up' : 'down'}-s-line text-lg`}></i>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex min-h-[calc(100vh-35px)]">
        {/* Sidebar */}
        {showSidebar && (
          <aside className="w-[250px] bg-white border border-gray-200 rounded m-2 p-4 h-fit shadow-sm">
            <div className="flex flex-col gap-2">
              <button 
                onClick={() => setShowIESModal(true)}
                className="text-[#008b8b] text-left text-sm hover:underline cursor-pointer"
              >
                Ver Dados da IES Emissora
              </button>
              <button 
                onClick={() => setShowCursoModal(true)}
                className="text-[#008b8b] text-left text-sm hover:underline cursor-pointer"
              >
                Ver Dados do Curso
              </button>
            </div>
          </aside>
        )}

        {/* Document Viewer */}
        <section className="flex-1 m-2" ref={viewerRef}>
          <div className={`bg-white border border-gray-200 rounded shadow-sm overflow-hidden ${isFullscreen ? 'h-screen' : 'min-h-[600px]'}`}>
            <div className="h-full flex flex-col">
              {/* Toolbar */}
              <div className="bg-[#f5f5f5] border-b border-gray-200 h-[40px] flex items-center justify-between px-3 shrink-0">
                {/* Left: Menu toggle */}
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setShowSidebar(!showSidebar)}
                    className="text-gray-500 hover:text-gray-700 p-1.5 rounded hover:bg-gray-200 cursor-pointer transition-colors"
                    title="Alternar barra lateral"
                  >
                    <i className="ri-list-unordered text-base w-4 h-4 flex items-center justify-center"></i>
                  </button>
                </div>

                {/* Center: Zoom + Page Nav + Fullscreen */}
                <div className="flex items-center gap-1">
                  {/* Zoom */}
                  <button
                    onClick={handleZoomIn}
                    className="text-gray-500 hover:text-gray-700 p-1.5 rounded hover:bg-gray-200 cursor-pointer transition-colors"
                    title="Aumentar zoom"
                  >
                    <i className="ri-zoom-in-line text-base w-4 h-4 flex items-center justify-center"></i>
                  </button>
                  <button
                    onClick={handleZoomOut}
                    className="text-gray-500 hover:text-gray-700 p-1.5 rounded hover:bg-gray-200 cursor-pointer transition-colors"
                    title="Diminuir zoom"
                  >
                    <i className="ri-zoom-out-line text-base w-4 h-4 flex items-center justify-center"></i>
                  </button>

                  <div className="w-px h-5 bg-gray-300 mx-1"></div>

                  {/* Page Navigation */}
                  <div className="flex items-center gap-1.5 text-sm text-gray-600">
                    <span className="whitespace-nowrap">Página</span>
                    <input
                      type="text"
                      value={currentPage}
                      onChange={handlePageInput}
                      className="w-[32px] h-[24px] text-center border border-gray-300 rounded text-sm bg-white focus:outline-none focus:border-gray-400"
                    />
                    <span className="whitespace-nowrap">de {numPages}</span>
                  </div>

                  {/* Page Up/Down arrows */}
                  <button
                    onClick={handlePrevPage}
                    className={`p-1 rounded transition-colors cursor-pointer ${currentPage <= 1 ? 'text-gray-300' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-200'}`}
                    title="Página anterior"
                    disabled={currentPage <= 1}
                  >
                    <i className="ri-arrow-up-s-line text-base w-4 h-4 flex items-center justify-center"></i>
                  </button>
                  <button
                    onClick={handleNextPage}
                    className={`p-1 rounded transition-colors cursor-pointer ${currentPage >= numPages ? 'text-gray-300' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-200'}`}
                    title="Próxima página"
                    disabled={currentPage >= numPages}
                  >
                    <i className="ri-arrow-down-s-line text-base w-4 h-4 flex items-center justify-center"></i>
                  </button>

                  <div className="w-px h-5 bg-gray-300 mx-1"></div>

                  {/* Fullscreen */}
                  <button
                    onClick={handleFullscreen}
                    className="text-gray-500 hover:text-gray-700 p-1.5 rounded hover:bg-gray-200 cursor-pointer transition-colors"
                    title={isFullscreen ? "Sair da tela cheia" : "Tela cheia"}
                  >
                    <i className={`${isFullscreen ? 'ri-fullscreen-exit-line' : 'ri-fullscreen-line'} text-base w-4 h-4 flex items-center justify-center`}></i>
                  </button>
                </div>

                {/* Right: Download only */}
                <div className="flex items-center gap-1">
                  <button
                    onClick={handleDownload}
                    disabled={isDownloading}
                    className={`text-gray-500 hover:text-gray-700 p-1.5 rounded hover:bg-gray-200 cursor-pointer transition-colors ${isDownloading ? 'opacity-50 pointer-events-none' : ''}`}
                    title="Baixar PDF do Diploma"
                  >
                    {isDownloading ? (
                      <i className="ri-loader-4-line text-base w-4 h-4 flex items-center justify-center animate-spin"></i>
                    ) : (
                      <i className="ri-download-2-line text-base w-4 h-4 flex items-center justify-center"></i>
                    )}
                  </button>
                </div>
              </div>

              {/* Document Display - PDF Viewer */}
              <div className="bg-[#e8e8e8] flex-1 flex flex-col items-center overflow-auto py-6 px-4">
                <div 
                  className="transition-all duration-200"
                  style={{ 
                    transform: `scale(${zoom / 100})`, 
                    transformOrigin: 'top center' 
                  }}
                >
                  <Document
                    file={pdfUrl}
                    onLoadSuccess={onDocumentLoadSuccess}
                    loading={
                      <div className="flex items-center justify-center p-8">
                        <i className="ri-loader-4-line text-3xl text-gray-400 animate-spin"></i>
                      </div>
                    }
                    error={
                      <div className="bg-white p-8 rounded shadow-lg text-center">
                        <i className="ri-file-damage-line text-4xl text-red-500 mb-2"></i>
                        <p className="text-gray-700">Erro ao carregar o PDF</p>
                      </div>
                    }
                  >
                    <Page
                      pageNumber={currentPage}
                      width={800}
                      renderTextLayer={true}
                      renderAnnotationLayer={true}
                      className="shadow-lg"
                    />
                  </Document>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Modal - Dados da IES Emissora */}
      {showIESModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl w-[90%] max-w-[700px] max-h-[90vh] overflow-auto">
            <div className="bg-[#008b8b] text-white px-4 py-3 flex items-center justify-between rounded-t-lg">
              <h2 className="font-semibold text-lg">Dados da IES Emissora</h2>
              <button 
                onClick={() => setShowIESModal(false)}
                className="text-white hover:text-gray-200 cursor-pointer"
              >
                <i className="ri-close-line text-2xl"></i>
              </button>
            </div>
            <div className="p-4">
              {/* Dados da IES Emissora */}
              <div className="mb-6">
                <h3 className="text-[#00CED1] font-bold text-base mb-3">Dados da IES Emissora</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex">
                    <span className="font-semibold text-gray-700 min-w-[140px]">Nome:</span>
                    <span className="text-gray-900">{dadosIES.nome}</span>
                  </div>
                  <div className="flex">
                    <span className="font-semibold text-gray-700 min-w-[140px]">Código MEC:</span>
                    <span className="text-gray-900">{dadosIES.codigoMEC}</span>
                  </div>
                  <div className="flex">
                    <span className="font-semibold text-gray-700 min-w-[140px]">CNPJ:</span>
                    <span className="text-gray-900">{dadosIES.cnpj}</span>
                  </div>
                </div>
              </div>

              {/* Endereço */}
              <div className="mb-6">
                <h3 className="text-[#00CED1] font-bold text-base mb-3">Endereço:</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex">
                    <span className="font-semibold text-gray-700 min-w-[140px]">Logradouro:</span>
                    <span className="text-gray-900">{dadosIES.endereco.logradouro}</span>
                  </div>
                  <div className="flex">
                    <span className="font-semibold text-gray-700 min-w-[140px]">Número:</span>
                    <span className="text-gray-900">{dadosIES.endereco.numero}</span>
                  </div>
                  <div className="flex">
                    <span className="font-semibold text-gray-700 min-w-[140px]">CEP:</span>
                    <span className="text-gray-900">{dadosIES.endereco.cep}</span>
                  </div>
                  <div className="flex">
                    <span className="font-semibold text-gray-700 min-w-[140px]">Bairro:</span>
                    <span className="text-gray-900">{dadosIES.endereco.bairro}</span>
                  </div>
                  <div className="flex">
                    <span className="font-semibold text-gray-700 min-w-[140px]">Município:</span>
                    <span className="text-gray-900">{dadosIES.endereco.municipio}</span>
                  </div>
                  <div className="flex">
                    <span className="font-semibold text-gray-700 min-w-[140px]">Código do Município:</span>
                    <span className="text-gray-900">{dadosIES.endereco.codigoMunicipio}</span>
                  </div>
                  <div className="flex">
                    <span className="font-semibold text-gray-700 min-w-[140px]">UF:</span>
                    <span className="text-gray-900">{dadosIES.endereco.uf}</span>
                  </div>
                </div>
              </div>

              {/* Credenciamento */}
              <div className="mb-6">
                <h3 className="text-[#00CED1] font-bold text-base mb-3">Credenciamento:</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex">
                    <span className="font-semibold text-gray-700 min-w-[180px]">Tipo:</span>
                    <span className="text-gray-900">{dadosIES.credenciamento.tipo}</span>
                  </div>
                  <div className="flex">
                    <span className="font-semibold text-gray-700 min-w-[180px]">Número:</span>
                    <span className="text-gray-900">{dadosIES.credenciamento.numero}</span>
                  </div>
                  <div className="flex">
                    <span className="font-semibold text-gray-700 min-w-[180px]">Data:</span>
                    <span className="text-gray-900">{dadosIES.credenciamento.data}</span>
                  </div>
                  <div className="flex">
                    <span className="font-semibold text-gray-700 min-w-[180px]">Seção:</span>
                    <span className="text-gray-900">{dadosIES.credenciamento.secao}</span>
                  </div>
                  <div className="flex">
                    <span className="font-semibold text-gray-700 min-w-[180px]">Página:</span>
                    <span className="text-gray-900">{dadosIES.credenciamento.pagina}</span>
                  </div>
                  <div className="flex">
                    <span className="font-semibold text-gray-700 min-w-[180px]">Data de Publicação:</span>
                    <span className="text-gray-900">{dadosIES.credenciamento.dataPublicacao}</span>
                  </div>
                </div>
              </div>

              {/* Renovação de Recredenciamento */}
              <div className="mb-6">
                <h3 className="text-[#00CED1] font-bold text-base mb-3">Renovação de Recredenciamento:</h3>
                <div className="mb-3">
                  <h4 className="text-[#00CED1] font-semibold text-sm mb-2">Informações Tramitação EMEC:</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex">
                      <span className="font-semibold text-gray-700 min-w-[180px]">Número do Processo:</span>
                      <span className="text-gray-900">{dadosIES.renovacaoRecredenciamento.numeroProcesso}</span>
                    </div>
                    <div className="flex">
                      <span className="font-semibold text-gray-700 min-w-[180px]">Tipo do Processo:</span>
                      <span className="text-gray-900">{dadosIES.renovacaoRecredenciamento.tipoProcesso}</span>
                    </div>
                    <div className="flex">
                      <span className="font-semibold text-gray-700 min-w-[180px]">Data do Cadastro:</span>
                      <span className="text-gray-900">{dadosIES.renovacaoRecredenciamento.dataCadastro}</span>
                    </div>
                    <div className="flex">
                      <span className="font-semibold text-gray-700 min-w-[180px]">Data do Protocolo:</span>
                      <span className="text-gray-900">{dadosIES.renovacaoRecredenciamento.dataProtocolo}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Dados Mantenedora */}
              <div className="mb-4">
                <h3 className="text-[#00CED1] font-bold text-base mb-3">Dados Mantenedora</h3>
                <div className="space-y-2 text-sm mb-4">
                  <div className="flex">
                    <span className="font-semibold text-gray-700 min-w-[140px]">Razão Social:</span>
                    <span className="text-gray-900">{dadosMantenedora.razaoSocial}</span>
                  </div>
                  <div className="flex">
                    <span className="font-semibold text-gray-700 min-w-[140px]">CNPJ:</span>
                    <span className="text-gray-900">{dadosMantenedora.cnpj}</span>
                  </div>
                </div>

                <h4 className="text-[#00CED1] font-semibold text-sm mb-2">Endereço:</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex">
                    <span className="font-semibold text-gray-700 min-w-[140px]">Logradouro:</span>
                    <span className="text-gray-900">{dadosMantenedora.endereco.logradouro}</span>
                  </div>
                  <div className="flex">
                    <span className="font-semibold text-gray-700 min-w-[140px]">Número:</span>
                    <span className="text-gray-900">{dadosMantenedora.endereco.numero}</span>
                  </div>
                  <div className="flex">
                    <span className="font-semibold text-gray-700 min-w-[140px]">Bairro:</span>
                    <span className="text-gray-900">{dadosMantenedora.endereco.bairro}</span>
                  </div>
                  <div className="flex">
                    <span className="font-semibold text-gray-700 min-w-[140px]">CEP:</span>
                    <span className="text-gray-900">{dadosMantenedora.endereco.cep}</span>
                  </div>
                  <div className="flex">
                    <span className="font-semibold text-gray-700 min-w-[140px]">Município:</span>
                    <span className="text-gray-900">{dadosMantenedora.endereco.municipio}</span>
                  </div>
                  <div className="flex">
                    <span className="font-semibold text-gray-700 min-w-[140px]">Código do Município:</span>
                    <span className="text-gray-900">{dadosMantenedora.endereco.codigoMunicipio}</span>
                  </div>
                  <div className="flex">
                    <span className="font-semibold text-gray-700 min-w-[140px]">UF:</span>
                    <span className="text-gray-900">{dadosMantenedora.endereco.uf}</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="px-4 pb-4">
              <button 
                onClick={() => setShowIESModal(false)}
                className="w-full bg-[#008b8b] text-white py-2 rounded hover:bg-[#007777] cursor-pointer whitespace-nowrap"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal - Dados do Curso */}
      {showCursoModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl w-[90%] max-w-[700px] max-h-[90vh] overflow-auto">
            <div className="bg-[#008b8b] text-white px-4 py-3 flex items-center justify-between rounded-t-lg">
              <h2 className="font-semibold text-lg">Dados do Curso</h2>
              <button 
                onClick={() => setShowCursoModal(false)}
                className="text-white hover:text-gray-200 cursor-pointer"
              >
                <i className="ri-close-line text-2xl"></i>
              </button>
            </div>
            <div className="p-4">
              {/* Dados do Curso */}
              <div className="mb-6">
                <h3 className="text-[#00CED1] font-bold text-base mb-3">Dados do Curso</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex">
                    <span className="font-semibold text-gray-700 min-w-[180px]">Nome do Curso:</span>
                    <span className="text-gray-900">{dadosCurso.nome}</span>
                  </div>
                  <div className="flex">
                    <span className="font-semibold text-gray-700 min-w-[180px]">Código Curso EMEC:</span>
                    <span className="text-gray-900">{dadosCurso.codigoEMEC}</span>
                  </div>
                  <div className="flex">
                    <span className="font-semibold text-gray-700 min-w-[180px]">Título Conferido:</span>
                    <span className="text-gray-900">{dadosCurso.tituloConferido}</span>
                  </div>
                  <div className="flex">
                    <span className="font-semibold text-gray-700 min-w-[180px]">Grau Conferido:</span>
                    <span className="text-gray-900">{dadosCurso.grauConferido}</span>
                  </div>
                </div>
              </div>

              {/* Endereço do Curso */}
              <div className="mb-6">
                <h3 className="text-[#00CED1] font-bold text-base mb-3">Endereço do Curso:</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex">
                    <span className="font-semibold text-gray-700 min-w-[180px]">Logradouro:</span>
                    <span className="text-gray-900">{dadosCurso.endereco.logradouro}</span>
                  </div>
                  <div className="flex">
                    <span className="font-semibold text-gray-700 min-w-[180px]">Número:</span>
                    <span className="text-gray-900">{dadosCurso.endereco.numero}</span>
                  </div>
                  <div className="flex">
                    <span className="font-semibold text-gray-700 min-w-[180px]">Bairro:</span>
                    <span className="text-gray-900">{dadosCurso.endereco.bairro}</span>
                  </div>
                  <div className="flex">
                    <span className="font-semibold text-gray-700 min-w-[180px]">CEP:</span>
                    <span className="text-gray-900">{dadosCurso.endereco.cep}</span>
                  </div>
                  <div className="flex">
                    <span className="font-semibold text-gray-700 min-w-[180px]">Município:</span>
                    <span className="text-gray-900">{dadosCurso.endereco.municipio}</span>
                  </div>
                  <div className="flex">
                    <span className="font-semibold text-gray-700 min-w-[180px]">Código do Município:</span>
                    <span className="text-gray-900">{dadosCurso.endereco.codigoMunicipio}</span>
                  </div>
                  <div className="flex">
                    <span className="font-semibold text-gray-700 min-w-[180px]">UF:</span>
                    <span className="text-gray-900">{dadosCurso.endereco.uf}</span>
                  </div>
                </div>
              </div>

              {/* Autorização */}
              <div className="mb-6">
                <h3 className="text-[#00CED1] font-bold text-base mb-3">Autorização:</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex">
                    <span className="font-semibold text-gray-700 min-w-[180px]">Tipo:</span>
                    <span className="text-gray-900">{dadosCurso.autorizacao.tipo}</span>
                  </div>
                  <div className="flex">
                    <span className="font-semibold text-gray-700 min-w-[180px]">Número:</span>
                    <span className="text-gray-900">{dadosCurso.autorizacao.numero}</span>
                  </div>
                  <div className="flex">
                    <span className="font-semibold text-gray-700 min-w-[180px]">Data:</span>
                    <span className="text-gray-900">{dadosCurso.autorizacao.data}</span>
                  </div>
                  <div className="flex">
                    <span className="font-semibold text-gray-700 min-w-[180px]">Data de Publicação:</span>
                    <span className="text-gray-900">{dadosCurso.autorizacao.dataPublicacao}</span>
                  </div>
                </div>
              </div>

              {/* Reconhecimento */}
              <div className="mb-6">
                <h3 className="text-[#00CED1] font-bold text-base mb-3">Reconhecimento:</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex">
                    <span className="font-semibold text-gray-700 min-w-[180px]">Tipo:</span>
                    <span className="text-gray-900">{dadosCurso.reconhecimento.tipo}</span>
                  </div>
                  <div className="flex">
                    <span className="font-semibold text-gray-700 min-w-[180px]">Número:</span>
                    <span className="text-gray-900">{dadosCurso.reconhecimento.numero}</span>
                  </div>
                  <div className="flex">
                    <span className="font-semibold text-gray-700 min-w-[180px]">Data:</span>
                    <span className="text-gray-900">{dadosCurso.reconhecimento.data}</span>
                  </div>
                  <div className="flex">
                    <span className="font-semibold text-gray-700 min-w-[180px]">Data de Publicação:</span>
                    <span className="text-gray-900">{dadosCurso.reconhecimento.dataPublicacao}</span>
                  </div>
                </div>
              </div>

              {/* Renovação de Reconhecimento */}
              <div className="mb-4">
                <h3 className="text-[#00CED1] font-bold text-base mb-3">Renovação de Reconhecimento:</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex">
                    <span className="font-semibold text-gray-700 min-w-[180px]">Tipo:</span>
                    <span className="text-gray-900">{dadosCurso.renovacaoReconhecimento.tipo}</span>
                  </div>
                  <div className="flex">
                    <span className="font-semibold text-gray-700 min-w-[180px]">Número:</span>
                    <span className="text-gray-900">{dadosCurso.renovacaoReconhecimento.numero}</span>
                  </div>
                  <div className="flex">
                    <span className="font-semibold text-gray-700 min-w-[180px]">Data:</span>
                    <span className="text-gray-900">{dadosCurso.renovacaoReconhecimento.data}</span>
                  </div>
                  <div className="flex">
                    <span className="font-semibold text-gray-700 min-w-[180px]">Veículo de Publicação:</span>
                    <span className="text-gray-900">{dadosCurso.renovacaoReconhecimento.veiculoPublicacao}</span>
                  </div>
                  <div className="flex">
                    <span className="font-semibold text-gray-700 min-w-[180px]">Seção:</span>
                    <span className="text-gray-900">{dadosCurso.renovacaoReconhecimento.secao}</span>
                  </div>
                  <div className="flex">
                    <span className="font-semibold text-gray-700 min-w-[180px]">Página:</span>
                    <span className="text-gray-900">{dadosCurso.renovacaoReconhecimento.pagina}</span>
                  </div>
                  <div className="flex">
                    <span className="font-semibold text-gray-700 min-w-[180px]">Data de Publicação:</span>
                    <span className="text-gray-900">{dadosCurso.renovacaoReconhecimento.dataPublicacao}</span>
                  </div>
                  <div className="flex">
                    <span className="font-semibold text-gray-700 min-w-[180px]">Número do DOU:</span>
                    <span className="text-gray-900">{dadosCurso.renovacaoReconhecimento.numeroDOU}</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="px-4 pb-4">
              <button 
                onClick={() => setShowCursoModal(false)}
                className="w-full bg-[#008b8b] text-white py-2 rounded hover:bg-[#007777] cursor-pointer whitespace-nowrap"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
