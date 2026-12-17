import {
  determinantes,
  determinantesAplicacoes,
} from "./algebra-linear/determinantes";
import {
  matrizesOperacoes,
  nucleoImagem,
  parametrizacao,
  sistemas as sistemasLineares,
} from "./algebra-linear/matrizes";
import {
  autovalores,
  diagonalizacao,
  diagonalizacaoAplicacoes,
} from "./algebra-linear/autovalores";
import {
  basesDimensao,
  espacosVetoriais,
  operacoesSubespacos,
} from "./algebra-linear/espacos";
import {
  basesOrtogonais,
  complementoOrtogonal,
  minimosQuadrados,
  produtoInterno,
  projecaoReflexao,
} from "./algebra-linear/produto-interno";
import {
  compostaInversa,
  representacoesTL,
  transformacoesGeometricas,
  transformacoesLineares,
} from "./algebra-linear/transformacoes";
import { vetoresPlanoEspaco, vetoresRn } from "./algebra-linear/vetores";
import {
  autovaloresNumericos,
  edoNumerica,
  erros,
  integracaoNumerica,
  interpolacao,
  sistemasNumericos,
  zeros,
} from "./calculo-numerico/aulas";
import {
  calculoProbabilidades,
  estatisticaDescritiva,
  estimadores,
  testesHipoteses,
  variaveisAleatorias,
} from "./probabilidade/aulas";
import {
  analises,
  equilibrioQuimico,
  estatisticaAnalitica,
  introducaoOrganica,
  reatividadeOrganica,
} from "./quimica/analitica-organica";
import {
  cineticaAvancada,
  eletroquimica,
  fenomenosSuperficie,
  funcoesInorganicas,
  quimicaNuclear,
  termodinamica,
} from "./quimica/fisico-outros";
import {
  estequiometria,
  estruturaAtomica,
  interacoesIntermoleculares,
  ligacoes,
  tabelaPeriodica,
} from "./quimica/geral-1";
import {
  cineticaQuimica,
  equilibriosFisicos,
  solucoes,
  termoquimica,
} from "./quimica/geral-2";
import {
  caMonofasico,
  caTrifasico,
  circuitosMagneticos,
  transformadores,
} from "./eletrica/ca-maquinas";
import {
  circuitosCC,
  introEletricidade,
  transitorio,
} from "./eletrica/circuitos";
import {
  conducao,
  conveccao,
  conveccaoMassica,
  difusaoMassica,
  fundamentosMassa,
  radiacao,
} from "./fenomenos/calor-massa";
import {
  analiseDiferencial,
  analiseDimensional,
  estaticaFluidos,
  formaIntegral,
} from "./fenomenos/mecflu-1";
import {
  canalAberto,
  escoamentoExterno,
  escoamentoInterno,
  maquinasFluxo,
} from "./fenomenos/mecflu-2";
import { dinamica, estatica } from "./mecanica/estatica-dinamica";
import {
  cargasAxiais,
  flexao,
  tensaoDeformacao,
  torcao,
} from "./mecanica/resistencia-1";
import {
  hiperestaticas,
  linhaElastica,
  transformacaoTensoes,
  trelicas,
} from "./mecanica/resistencia-2";
import {
  agitacao,
  bombasCompressores,
  colunasSeparacao,
  flashDestilacao,
  separacaoParticulas,
  sistemasParticulados,
} from "./operacoes-unitarias/aulas";
import { edo } from "./calculo-2/edo";
import { improprias } from "./calculo-2/improprias";
import { series } from "./calculo-2/series";
import { tecnicas } from "./calculo-2/tecnicas";
import { c4EdoAplicacao, c4EdoHomogenea } from "./calculo-4/edo-segunda-ordem";
import {
  c4Calor,
  c4EdpQuaisquer,
  c4Fourier,
  c4Laplace2D,
  c4Onda,
  c4ValorContorno,
} from "./calculo-4/fourier-edp";
import {
  c4Laplace1,
  c4Laplace2,
  c4LaplaceEdo,
  c4LaplaceInversa,
  c4LaplaceTopicos,
} from "./calculo-4/laplace";
import {
  c4Criterios1,
  c4Criterios2,
  c4IntroSeries,
  c4LimiteSequencia,
} from "./calculo-4/sequencias-series";
import {
  c4EdoSeries,
  c4SeriesPotencia,
  c4Taylor,
} from "./calculo-4/series-potencia";
import { duplas } from "./calculo-3/duplas";
import { gradiente } from "./calculo-3/gradiente";
import { parciais } from "./calculo-3/parciais";
import { ideiaDupla, ideiaTripla, tiposDeRegiao } from "./calculo-3/explicacoes-integrais";
import { triplas } from "./calculo-3/triplas";
import {
  aplicacoesLinha,
  conservativo,
  green,
  linhaEscalar,
  linhaVetorial,
  parametrizacaoCurvas,
} from "./calculo-3/linha";
import {
  gauss,
  integralSuperficie,
  parametrizacaoSuperficies,
  stokes,
} from "./calculo-3/superficie";
import { derivadas } from "./derivadas";
import { integrais } from "./integrais";
import { limites } from "./limites";
import { algebra } from "./pre-calculo/algebra";
import { funcoesBasicas } from "./pre-calculo/funcoes";
import {
  ciclosSegundaLei,
  misturasPsicrometria,
  primeiraLei,
  sistemasVolumesControle,
} from "./termodinamica/aulas";
import {
  classificacaoMateriais,
  estruturaAtomica as ligacoesMateriais,
  solidosCristalinos,
} from "./materiais/estrutura";
import { defeitosDeformacao, falhas } from "./materiais/defeitos-falhas";
import {
  diagramaFases,
  ligasMetalicas,
  transformacoesFases,
  tratamentoTermico,
} from "./materiais/fases-ligas";
import {
  controladorClassico,
  metodosControle,
  sistemasDinamicos,
} from "./controle/aulas";
import { linguagemC, linguagemPython } from "./programacao/c-python";
import { linguagemCpp, linguagemMatlab } from "./programacao/matlab-cpp";
import {
  fbMovimentoUniforme,
  fbMuvQuedaLivre,
  fbUnidadesNotacao,
  fbVetoresBasico,
} from "./fisica/fb-fundamentos-cinematica";
import {
  fbLeisNewtonBasico,
  fbOndasEletricidadeBasica,
  fbTermologiaBasica,
  fbTrabalhoEnergiaPotencia,
} from "./fisica/fb-dinamica-termo-eletricidade";
import {
  f1CircularAcelerado,
  f1Lancamento,
  f1MCU,
  f1MRUV,
  f1Mov2D,
  f1Relativo,
  f1Velocidade,
  f1Vetores,
} from "./fisica/f1-cinematica";
import {
  f1Atrito,
  f1ConservacaoEnergia,
  f1ConservativasNao,
  f1ElasticaCentripeta,
  f1EnergiaCineticaPotencial,
  f1EnergiaForca,
  f1LeisNewton,
  f1PesoNormalTracao,
  f1Trabalho,
} from "./fisica/f1-dinamica";
import {
  f1CentroMassa,
  f1Colisoes,
  f1ConservacaoMomento,
  f1MomentoAngular,
  f1MomentoImpulso,
  f1MomentoInercia,
  f1Torque,
} from "./fisica/f1-particulas-rotacao";
import {
  f2Calor,
  f2GasesIdeais,
  f2Hidrodinamica,
  f2Hidrostatica,
  f2IntroFluidos,
  f2Maquinas,
  f2PrimeiraLei,
  f2SegundaLei,
  f2Temperatura,
} from "./fisica/f2-fluidos-termo";
import {
  f2Doppler,
  f2EnergiaMHS,
  f2Interferencia,
  f2IntroMHS,
  f2IntroOndas,
  f2MHAForcadas,
  f2MassaMola,
  f2OndasCorda,
  f2OndasSonoras,
  f2Pendulos,
  f2TubosBatimentos,
} from "./fisica/f2-oscilacoes-ondas";
import {
  f3CampoExtensos,
  f3CampoPontual,
  f3Capacitores,
  f3Cargas,
  f3Corrente,
  f3Gauss,
  f3PotenciaFem,
  f3Potencial,
  f3ResistenciaOhm,
} from "./fisica/f3-eletricidade";
import {
  f3Ampere,
  f3BiotSavart,
  f3CampoForcaMagnetica,
  f3CircuitosCA,
  f3FaradayLenz,
  f3Inducao,
} from "./fisica/f3-magnetismo";
import {
  f4Difracao,
  f4EfeitosRefracao,
  f4EnergiaPoynting,
  f4FilmesFinos,
  f4Interferencia,
  f4IntroOndasEM,
  f4MomentoPressao,
  f4MultiplasFendas,
  f4Polarizacao,
  f4Redes,
  f4RefracaoReflexao,
} from "./fisica/f4-luz-optica";
import {
  f4Bohr,
  f4CorpoNegroCompton,
  f4DopplerRelativistico,
  f4Dualidade,
  f4Fotons,
  f4Lorentz,
  f4MomentoEnergiaRel,
  f4Schrodinger,
  f4TempoDistancia,
} from "./fisica/f4-moderna";
import { calculo1DerivadasNotes } from "./explicacoes/calculo-1-derivadas";
import { calculo1DerivadasBasicoNotes } from "./explicacoes/calculo-1-derivadas-basico";
import { calculo1IntegraisNotes } from "./explicacoes/calculo-1-integrais";
import { calculo1IntegraisBasicoNotes } from "./explicacoes/calculo-1-integrais-basico";
import { calculo2Notes } from "./explicacoes/calculo-2";
import { calculo3Notes } from "./explicacoes/calculo-3";
import { calculo4FourierEdpNotes } from "./explicacoes/calculo-4-fourier-edp";
import { calculo4LaplaceNotes } from "./explicacoes/calculo-4-laplace";
import { calculo4PotenciasEdoNotes } from "./explicacoes/calculo-4-potencias-edo";
import { calculo4SequenciasSeriesNotes } from "./explicacoes/calculo-4-sequencias-series";
import { preCalculoNotes } from "./explicacoes/pre-calculo";
import { preCalculoBasicoNotes } from "./explicacoes/pre-calculo-basico";
import type { LessonNotes } from "./explicacoes/types";
import { reforcar } from "./reforcos";
import type { Lesson } from "./types";
import { numeros, porcentagem, vetoresMatrizes } from "./ufrj/basica";
import {
  derivadasDeFuncoes,
  esboco,
  lhopital,
  taxas,
  tecnicasDeDerivacao,
} from "./ufrj/calculo-1-derivadas";
import {
  arco,
  improprias1,
  metodos1,
  tfc,
  volumes,
} from "./ufrj/calculo-1-integrais";
import {
  extraDerivadasDeFuncoes,
  extraEsboco,
  extraLhopital,
  extraTaxas,
  extraTecnicasDeDerivacao,
} from "./ufrj/extras-derivadas";
import {
  extraArco,
  extraImproprias,
  extraMetodos1,
  extraMetodos2,
  extraTfc,
  extraVolumes,
} from "./ufrj/extras-integrais";
import { equacoesP3, funcoesP3 } from "./ufrj/equacoes-e-funcoes-p3";
import { funcoesUfrj, inequacoes, polinomios } from "./ufrj/pre-calculo-p2";
import { triangulos } from "./ufrj/triangulos";
import { calculo1aModules } from "./uff/calculo-1a";
import {
  calculo1UfrrjModules,
  calculo2UfrrjModules,
  calculo3UfrrjModules,
} from "./ufrrj/calculo";
import {
  fisica1UfrrjModules,
  fisica2UfrrjModules,
  fisica3UfrrjModules,
} from "./ufrrj/fisica";
import {
  calculoUmaVariavelModules,
  calculoVariasVariaveisModules,
  calculoVetorialModules,
  edoModules,
  edpESeriesModules,
  eletricidadeBasicaModules,
  fisicaTermicaModules,
  mecanicaBasicaModules,
} from "./cefet-rj/cursos";
import {
  calculo1Modules as calculo1PucModules,
  calculo2Modules as calculo2PucModules,
  calculo3Modules as calculo3PucModules,
  calculo4Modules as calculo4PucModules,
  calculoBModules,
  calculoUmaVariavelAModules,
} from "./puc-rio/cursos";
import {
  fisica1Modules as fisica1PucModules,
  fisica2Modules as fisica2PucModules,
  fisica4Modules as fisica4PucModules,
  fisicaBModules,
  mecanicaNewtonianaAModules,
} from "./puc-rio/fisica";
import {
  analiseDasVariacoesModules,
  basesMatematicasModules,
  cdi1Modules,
  cdi2Modules,
  cdi3Modules,
  edoELaplaceModules,
  funcoesVetoriaisEIntegraisMultiplasModules,
  limitesDerivadasIntegraisModules,
  matematicaBasicaModules,
  preCalculoModules,
} from "./estacio/cursos";
import {
  basesFisicasModules,
  cinematicaNewtonEnergiaModules,
  eletrostaticaCircuitosEletromagnetismoModules,
  fluidosETermodinamicaModules,
  fte1Modules,
  fte2Modules,
  fte3Modules,
} from "./estacio/fisica";
import {
  calculo1UspModules,
  calculo2UspModules,
  calculo3UspModules,
  calculo4UspModules,
} from "./usp/cursos";
import {
  fisica1UspModules,
  fisica2UspModules,
  fisica3UspModules,
  fisica4UspModules,
} from "./usp/fisica";
import {
  calculo1UnicampModules,
  calculo2UnicampModules,
  calculo3UnicampModules,
} from "./unicamp/cursos";
import {
  calculo1UfmgModules,
  calculo2UfmgModules,
  calculo3UfmgModules,
  calculoVariasVariaveisUfmgModules,
  equacoesDiferenciaisBUfmgModules,
  eletromagnetismoUfmgModules,
  equacoesDiferenciaisUfmgModules,
  mecanicaUfmgModules,
  opticaUfmgModules,
  oscilacoesEOndasUfmgModules,
  quanticaUfmgModules,
  termodinamicaUfmgModules,
} from "./ufmg/cursos";
import { espelhosELentes, refracaoEmSuperficiesEsfericas } from "./ufmg/optica-geometrica";
import {
  calculo1CefetMgModules,
  calculo2aCefetMgModules,
  calculo2bCefetMgModules,
  calculo3CefetMgModules,
  calculo4CefetMgModules,
  equacoesDiferenciaisCefetMgModules,
  fisica1CefetMgModules,
  fisica2CefetMgModules,
  fisica3CefetMgModules,
} from "./cefet-mg/cursos";
import { aproximacaoDeFuncoes } from "./cefet-mg/aproximacao-de-funcoes";
import { fourierTopicosAvancados, taylorTresVariaveis } from "./usp/novas";
import {
  calculo1UfscarModules,
  calculo2UfscarModules,
  calculo3UfscarModules,
  edoUfscarModules,
  fisica1UfscarModules,
  fisica2UfscarModules,
  fisica3UfscarModules,
  seriesEEdUfscarModules,
  type UfscarExtras,
} from "./ufscar/cursos";
import {
  basesMatematicasUfabcModules,
  fenomenosEletromagneticosUfabcModules,
  fenomenosMecanicosUfabcModules,
  fenomenosTermicosUfabcModules,
  fisicaQuanticaUfabcModules,
  funcoesDeUmaVariavelUfabcModules,
  funcoesDeVariasVariaveisUfabcModules,
  introducaoEdoUfabcModules,
} from "./ufabc/cursos";
import {
  calculo1UfprModules,
  calculo2UfprModules,
  calculo3UfprModules,
  calculo4UfprModules,
  cdi1UfprModules,
  cdi2UfprModules,
  cdi3UfprModules,
  fisica1UfprModules,
  fisica2UfprModules,
  fisica3UfprModules,
  type UfprExtras,
} from "./ufpr/cursos";
import {
  calculo1UfesModules,
  calculo2UfesModules,
  calculo3aUfesModules,
  calculo3bUfesModules,
  fisica1UfesModules,
  fisica2UfesModules,
  fisica3UfesModules,
  mecanicaClassicaUfesModules,
} from "./ufes/cursos";
import {
  cdi1UfopModules,
  cdi2UfopModules,
  cdi3UfopModules,
  fisica1UfopModules,
  fisica2UfopModules,
  fisica3UfopModules,
  introducaoEdoUfopModules,
} from "./ufop/cursos";
import { equilibrioEmCorpos2D3D } from "./unicamp/equilibrio-2d-3d";
import {
  cdi1UnespModules,
  cdi2UnespModules,
  cdi3UnespModules,
  cdi4UnespModules,
  fisica1UnespModules,
  fisica2UnespModules,
  fisica3UnespModules,
  type UnespExtras,
} from "./unesp/cursos";
import {
  calculo1UfamModules,
  calculo2UfamModules,
  edoUfamModules,
  fisicaGeral1UfamModules,
  fisicaGeral2UfamModules,
} from "./ufam/cursos";
import {
  cdi1UfpbModules,
  cdi2UfpbModules,
  cdi3UfpbModules,
  fisicaGeral1UfpbModules,
  fisicaGeral2UfpbModules,
  fisicaGeral3UfpbModules,
  seriesEdoUfpbModules,
} from "./ufpb/cursos";
import {
  calculo1UfpiModules,
  calculo2UfpiModules,
  calculo3UfpiModules,
  edoUfpiModules,
  fisica1UfpiModules,
  fisica2UfpiModules,
  fisica3UfpiModules,
} from "./ufpi/cursos";
import {
  calculo1aUfgModules,
  calculo2aUfgModules,
  calculo2bUfgModules,
  calculo3aUfgModules,
  edoUfgModules,
  fisica1UfgModules,
  fisica2UfgModules,
  fisica3UfgModules,
} from "./ufg/cursos";
import {
  calculo1UnbModules,
  calculo2UnbModules,
  calculo3UnbModules,
  fisica1UnbModules,
  fisica2UnbModules,
  fisica3UnbModules,
} from "./unb/cursos";
import {
  calculo1UfalModules,
  calculo2UfalModules,
  calculo3UfalModules,
  calculo4UfalModules,
  fisica1UfalModules,
  fisica2UfalModules,
  fisica3UfalModules,
} from "./ufal/cursos";
import {
  calculo1UfvModules,
  calculo2UfvModules,
  calculo3UfvModules,
  fisica1UfvModules,
  fisica2UfvModules,
  fisica3UfvModules,
  type UfvExtras,
} from "./ufv/cursos";
import {
  calculoAUfbaModules,
  calculoBUfbaModules,
  calculoCUfbaModules,
  fisica1UfbaModules,
  fisica2UfbaModules,
  fisica3UfbaModules,
} from "./ufba/cursos";
import {
  calculo1UfrnModules,
  calculo2UfrnModules,
  calculo3UfrnModules,
  edoUfrnModules,
  fisicaClassica1UfrnModules,
  fisicaClassica2UfrnModules,
  fisicaClassica3UfrnModules,
  preCalculoUfrnModules,
  type UfrnExtras,
} from "./ufrn/cursos";
import {
  calculo1UfpeModules,
  calculo2UfpeModules,
  calculo3UfpeModules,
  calculo4UfpeModules,
  fisica1UfpeModules,
  fisica2UfpeModules,
  fisica3UfpeModules,
  fisica4UfpeModules,
} from "./ufpe/cursos";
import {
  calculo2aUfrgsModules,
  cga1UfrgsModules,
  cga2UfrgsModules,
  edoUfrgsModules,
  eletromagnetismoUfrgsModules,
  fisica1cUfrgsModules,
  fisica3cUfrgsModules,
  fisica3dUfrgsModules,
  type UfrgsOptica,
} from "./ufrgs/cursos";
import {
  calculo1UfscModules,
  calculo2UfscModules,
  calculo3UfscModules,
  calculoAUfscModules,
  calculoBUfscModules,
  calculoCUfscModules,
  calculoDUfscModules,
  fisica1UfscModules,
  fisica2UfscModules,
  fisica3UfscModules,
  fisica4UfscModules,
  preCalculoUfscModules,
  seriesEdUfscModules,
  type UfscExtras,
} from "./ufsc/cursos";
import {
  calculo1UtfprModules,
  calculo2UtfprModules,
  calculo3UtfprModules,
  edoUtfprModules,
  fisica1UtfprModules,
  fisica2UtfprModules,
  fisica3UtfprModules,
} from "./utfpr/cursos";
import {
  calculoFundamentalUfcModules,
  calculoVetorialUfcModules,
  eletromagnetismoUfcModules,
  fisicaFundamentalUfcModules,
  fisicaOndulatoriaUfcModules,
  matematicaAplicadaUfcModules,
} from "./ufc/cursos";
import {
  calculo1UfuModules,
  calculo2UfuModules,
  calculo3UfuModules,
  eletromagnetismoUfuModules,
  fisica1UfuModules,
  fisica2UfuModules,
  fisica3UfuModules,
} from "./ufu/cursos";
import {
  calculo1UfjfModules,
  calculo2UfjfModules,
  calculo3UfjfModules,
  ed1UfjfModules,
  ed2UfjfModules,
  fisica1UfjfModules,
  fisica2UfjfModules,
  fisica3UfjfModules,
  fisica4UfjfModules,
  type UfjfExtras,
} from "./ufjf/cursos";
import {
  calculo1UfmsModules,
  calculo2UfmsModules,
  calculo3UfmsModules,
  edoUfmsModules,
  fisica1UfmsModules,
  fisica2UfmsModules,
  fisica3UfmsModules,
  type UfmsExtras,
} from "./ufms/cursos";
import {
  calculo1UfpaModules,
  calculo2UfpaModules,
  calculo3UfpaModules,
  fisicaFundamental1UfpaModules,
  fisicaFundamental2UfpaModules,
} from "./ufpa/cursos";
import {
  cdi1UfcgModules,
  cdi2UfcgModules,
  cdi3UfcgModules,
  edlUfcgModules,
  fisica1UfcgModules,
  fisica2UfcgModules,
} from "./ufcg/cursos";
import {
  calculo1UfmtModules,
  calculo2UfmtModules,
  calculo3UfmtModules,
  calculo4UfmtModules,
  fisica1UfmtModules,
  fisica2UfmtModules,
  fisica3UfmtModules,
  fisica4UfmtModules,
} from "./ufmt/cursos";
import {
  calculo1UfsModules,
  calculo2UfsModules,
  calculo3UfsModules,
  calculo4UfsModules,
  edoUfsModules,
  fisicaAUfsModules,
  fisicaBUfsModules,
  fisicaCUfsModules,
  type UfsExtras,
  type UfsFisicaExtras,
} from "./ufs/cursos";
import {
  calculo1UfmaModules,
  calculo2UfmaModules,
  calculo3UfmaModules,
  fenomenosMecanicosUfmaModules,
  oscilatoriosUfmaModules,
} from "./ufma/cursos";
import {
  cdi1UemModules,
  cdi2UemModules,
  cdi3UemModules,
  fisica1UemModules,
  fisica2UemModules,
  fisica3UemModules,
  type UemFisicaExtras,
} from "./uem/cursos";
import {
  calculo1PucMinasModules,
  calculo2PucMinasModules,
  calculo3PucMinasModules,
  calculo4PucMinasModules,
  edoPucMinasModules,
  fisicaGeral1PucMinasModules,
  fisicaGeral2PucMinasModules,
  fisicaGeral3PucMinasModules,
} from "./puc-minas/cursos";
import {
  eletricidadePucprModules,
  fisicaDoMovimentoPucprModules,
  modelagemAvancadaPucprModules,
  modelagemPucprModules,
} from "./pucpr/cursos";
import {
  calculo1ImeModules,
  calculo2ImeModules,
  calculo3ImeModules,
  fisica1ImeModules,
  fisica2ImeModules,
} from "./ime/cursos";
import {
  fisica1UnicampModules,
  fisica2UnicampModules,
  fisica3UnicampModules,
  fisica4UnicampModules,
} from "./unicamp/fisica";
import { calculo1UerjModules } from "./uerj/calculo-1";
import { calculo2UerjModules } from "./uerj/calculo-2";
import { calculo3UerjModules } from "./uerj/calculo-3";
import { equacoesDiferenciaisUerjModules } from "./uerj/equacoes-diferenciais";
import {
  fisica1UerjModules,
  fisica2UerjModules,
  fisica3UerjModules,
} from "./uerj/fisica";
import { calculo2aModules } from "./uff/calculo-2a";
import { calculo2bModules } from "./uff/calculo-2b";
import { calculo3aModules } from "./uff/calculo-3a";
import {
  DUPLAS_PARTE_1_EXTRAS,
  DUPLAS_PARTE_2_EXTRAS,
  INTRO_DUPLAS_EXTRAS,
  INTRO_TRIPLAS_EXTRAS,
  METODOS_TRIPLAS_EXTRAS,
  withExtras,
} from "./exercicios-extras";
import { part } from "./uff/partes";
import { equacoesDiferenciaisModules } from "./uff/equacoes-diferenciais";
import { fisica1Modules } from "./uff/fisica-1";
import { fisica2Modules } from "./uff/fisica-2";
import { trigonometria } from "./ufrj/trigonometria";

export type Area = {
  slug: string;
  title: string;
  /** símbolo grande dos cards */
  symbol: string;
  /** nome curto, para a lista de áreas no celular */
  short?: string;
};

/** Faculdade com aulas próprias; o slug é o do cadastro (e-MEC). */
export type Institution = { slug: string; short: string };

/** Bloco de aulas; `symbol` aparece no cabeçalho (sem ele, o da área). */
export type Module = { title: string; symbol?: string; lessons: Lesson[] };

export type Course = {
  slug: string;
  area: string;
  title: string;
  summary: string;
  /** sem faculdade, a matéria vale para todos */
  institution?: string;
  /** blocos com título, como "Matemática básica"; sem eles, um bloco só */
  modules: Module[];
  /** todas as aulas, na ordem dos blocos */
  lessons: Lesson[];
};

/** Explicações completas dos exercícios, escritas à parte (por matéria). */
/** Junta arquivos de explicação que cobrem as mesmas aulas (por exemplo, níveis 0–1 e 2–3). */
function mergeNotes(...parts: LessonNotes[]): LessonNotes {
  const merged: LessonNotes = {};
  for (const part of parts) {
    for (const [lesson, notes] of Object.entries(part))
      merged[lesson] = { ...merged[lesson], ...notes };
  }
  return merged;
}

const EXERCISE_NOTES: Record<string, LessonNotes> = {
  "ufrj-pre-calculo": mergeNotes(preCalculoNotes, preCalculoBasicoNotes),
  "ufrj-calculo-1": mergeNotes(
    calculo1DerivadasNotes,
    calculo1IntegraisNotes,
    calculo1DerivadasBasicoNotes,
    calculo1IntegraisBasicoNotes,
  ),
  "ufrj-calculo-2": calculo2Notes,
  "ufrj-calculo-3": calculo3Notes,
  "ufrj-calculo-4": mergeNotes(
    calculo4SequenciasSeriesNotes,
    calculo4PotenciasEdoNotes,
    calculo4LaplaceNotes,
    calculo4FourierEdpNotes,
  ),
};

/**
 * Junta as explicações aos exercícios da aula. Se o começo do enunciado não
 * bater (a ordem mudou ou há erro de digitação), em desenvolvimento isso para
 * tudo, para não mostrar a explicação no exercício errado.
 */
function withNotes(courseSlug: string, lesson: Lesson): Lesson {
  const notes = EXERCISE_NOTES[courseSlug]?.[lesson.slug];
  if (!notes) return lesson;
  const exercises = lesson.exercises.map((group) => [
    ...group,
  ]) as Lesson["exercises"];
  for (const [position, { check, ...extra }] of Object.entries(notes)) {
    const [level, index] = position.split(".").map(Number);
    const exercise = exercises[level]?.[index];
    if (!exercise || !exercise.statement.startsWith(check)) {
      if (process.env.NODE_ENV !== "production") {
        throw new Error(
          `Explicação ${courseSlug}/${lesson.slug} ${position} não bate com o enunciado.`,
        );
      }
      continue;
    }
    exercises[level][index] = { ...exercise, ...extra };
  }
  return { ...lesson, exercises };
}

function course(
  input: Omit<Course, "lessons" | "modules"> &
    ({ lessons: Lesson[] } | { modules: Module[] }),
): Course {
  const rawModules =
    "modules" in input
      ? input.modules
      : [{ title: "", lessons: input.lessons }];
  const modules = rawModules.map((item) => ({
    ...item,
    lessons: item.lessons.map((lesson) => reforcar(withNotes(input.slug, lesson))),
  }));
  return {
    ...input,
    modules,
    lessons: modules.flatMap((item) => item.lessons),
  };
}

/** A mesma aula com mais questões no fim de cada nível. */
function withExtra(lesson: Lesson, extra: Lesson["exercises"]): Lesson {
  return {
    ...lesson,
    exercises: lesson.exercises.map((group, level) => [
      ...group,
      ...extra[level],
    ]) as Lesson["exercises"],
  };
}

/**
 * Aulas do Cálculo 3 da UFRJ que ficaram fora da divisão nova, mas que outras
 * matérias (as da UFF) ainda montam a partir delas, já com as explicações.
 */
const CALCULO_3_SOURCES: Record<string, Lesson> = Object.fromEntries(
  [parciais, gradiente, duplas, triplas].map((lesson) => [
    lesson.slug,
    withNotes("ufrj-calculo-3", lesson),
  ]),
);

/** Cálculo 3 da UFRJ na divisão de aulas da UFRJ: 4 blocos e 15 aulas. */
function calculo3Modules(): Module[] {
  /** um pedaço de aula antiga, com uma seção de explicação na frente */
  const withIntro = (
    lesson: Parameters<typeof part>[0],
    intro: Lesson["sections"][number] | null,
    extras: Parameters<typeof withExtras>[1],
  ): Lesson => {
    const built = withExtras(part(lesson), extras);
    return intro ? { ...built, sections: [intro, ...built.sections] } : built;
  };
  const duplasFull = CALCULO_3_SOURCES["integrais-duplas"];
  const triplasFull = CALCULO_3_SOURCES["integrais-triplas"];
  return [
    {
      title: "Integrais duplas",
      symbol: "∬",
      lessons: [
        withIntro({
          slug: "introducao-as-integrais-duplas",
          title: "Introdução às Integrais Duplas",
          summary: "A integral dupla como volume e o teorema de Fubini em retângulos.",
          goals: ["Entender a integral dupla como volume", "Calcular integrais iteradas em retângulos"],
          sections: [{ from: duplasFull, id: "fubini" }],
          exercises: [{ from: duplasFull, at: ["0.0", "0.3"] }],
        }, ideiaDupla, INTRO_DUPLAS_EXTRAS),
        withIntro({
          slug: "metodos-de-resolucao-de-integrais-duplas-parte-1",
          title: "Métodos de Resolução de Integrais Duplas - Parte I",
          summary: "Regiões gerais e a troca da ordem de integração.",
          goals: ["Montar os limites em regiões gerais", "Trocar a ordem de integração"],
          sections: [{ from: duplasFull, id: "regioes-gerais" }],
          exercises: [{ from: duplasFull, at: ["0.1", "1.0", "2.0", "3.2"] }],
        }, tiposDeRegiao, DUPLAS_PARTE_1_EXTRAS),
        withIntro({
          slug: "metodos-de-resolucao-de-integrais-duplas-parte-2",
          title: "Métodos de Resolução de Integrais Duplas - Parte II",
          summary: "Coordenadas polares e aplicações: área, volume, massa e centro de massa.",
          goals: [
            "Passar uma integral dupla para polares",
            "Calcular área, volume, massa e centro de massa",
          ],
          sections: [
            { from: duplasFull, id: "polares" },
            { from: duplasFull, id: "aplicacoes" },
          ],
          exercises: [
            { from: duplasFull, at: ["0.2", "1.1", "1.2", "2.1", "2.2", "3.0", "3.1"] },
          ],
        }, null, DUPLAS_PARTE_2_EXTRAS),
      ],
    },
    {
      title: "Integrais triplas",
      symbol: "∭",
      lessons: [
        withIntro({
          slug: "introducao-as-integrais-triplas",
          title: "Introdução às Integrais Triplas",
          summary: "A integral tripla em caixas e em sólidos simples.",
          goals: ["Calcular integrais triplas iteradas", "Montar os limites de um sólido"],
          sections: [{ from: triplasFull, id: "triplas" }],
          exercises: [{ from: triplasFull, at: ["0.0", "0.1", "0.2", "1.2", "3.2"] }],
        }, ideiaTripla, INTRO_TRIPLAS_EXTRAS),
        withIntro({
          slug: "metodos-de-resolucao-de-integrais-triplas",
          title: "Métodos de Resolução de Integrais Triplas",
          summary: "Coordenadas cilíndricas e esféricas, com volumes e centro de massa.",
          goals: ["Usar coordenadas cilíndricas", "Usar coordenadas esféricas"],
          sections: [
            { from: triplasFull, id: "cilindricas" },
            { from: triplasFull, id: "esfericas" },
          ],
          exercises: [
            { from: triplasFull, at: ["0.3", "1.0", "1.1", "2.0", "2.1", "2.2", "3.0", "3.1"] },
          ],
        }, null, METODOS_TRIPLAS_EXTRAS),
      ],
    },
    {
      title: "Integrais de linha",
      symbol: "∮",
      lessons: [parametrizacaoCurvas, linhaEscalar, linhaVetorial, green, conservativo, aplicacoesLinha],
    },
    {
      title: "Integrais de superfície",
      symbol: "∯",
      lessons: [parametrizacaoSuperficies, integralSuperficie, stokes, gauss],
    },
  ];
}

/** Novas áreas entram aqui quando tiverem matérias. */
// as que ainda não têm cursos aparecem como "em breve"
export const areas: Area[] = [
  { slug: "calculo", title: "Cálculo", symbol: "π" },
  { slug: "fisica", title: "Física", symbol: "ħ" },
  {
    slug: "algebra-linear",
    title: "Álgebra Linear e Geometria Analítica",
    symbol: "λ",
    short: "Álgebra Linear",
  },
  {
    slug: "probabilidade",
    title: "Probabilidade e Estatística",
    symbol: "σ",
    short: "Probabilidade",
  },
  { slug: "quimica", title: "Química", symbol: "pH" },
  { slug: "calculo-numerico", title: "Cálculo Numérico", symbol: "≈" },
  {
    slug: "mecanica",
    title: "Mecânica e Resistência dos Materiais",
    symbol: "τ",
    short: "Mecânica",
  },
  {
    slug: "fenomenos",
    title: "FenTrans, MecFlu, TransCal e TransMassa",
    symbol: "∇",
    short: "Fenômenos",
  },
  { slug: "eletrica", title: "Elétrica", symbol: "Ω" },
  {
    slug: "operacoes-unitarias",
    title: "Operações Unitárias",
    symbol: "⇄",
    short: "Op. Unitárias",
  },
  { slug: "termodinamica", title: "Termodinâmica", symbol: "Δ" },
  {
    slug: "materiais",
    title: "Ciência dos Materiais",
    symbol: "ε",
    short: "Materiais",
  },
  {
    slug: "controle",
    title: "Sistemas de Controle",
    symbol: "ζ",
    short: "Controle",
  },
  { slug: "programacao", title: "Programação", symbol: "{}" },
];

export const institutions: Institution[] = [
  { slug: "emec-586", short: "UFRJ" },
  { slug: "emec-572", short: "UFF" },
  { slug: "emec-547", short: "UERJ" },
  { slug: "emec-574", short: "UFRRJ" },
  { slug: "emec-593", short: "CEFET/RJ" },
  { slug: "emec-528", short: "PUC-Rio" },
  { slug: "emec-163", short: "Estácio" },
  { slug: "usp", short: "USP" },
  { slug: "emec-165", short: "UVA" },
  { slug: "unicamp", short: "Unicamp" },
  { slug: "emec-575", short: "UFMG" },
  { slug: "emec-594", short: "CEFET/MG" },
  { slug: "emec-7", short: "UFSCar" },
  { slug: "emec-4925", short: "UFABC" },
  { slug: "emec-571", short: "UFPR" },
  { slug: "emec-573", short: "UFES" },
  { slug: "emec-6", short: "UFOP" },
  { slug: "emec-56", short: "UNESP" },
  { slug: "emec-4", short: "UFAM" },
  { slug: "emec-579", short: "UFPB" },
  { slug: "emec-5", short: "UFPI" },
  { slug: "emec-584", short: "UFG" },
  { slug: "emec-2", short: "UnB" },
  { slug: "emec-577", short: "Ufal" },
  { slug: "emec-8", short: "UFV" },
  { slug: "emec-578", short: "UFBA" },
  { slug: "emec-570", short: "UFRN" },
  { slug: "emec-580", short: "UFPE" },
  { slug: "emec-581", short: "UFRGS" },
  { slug: "emec-585", short: "UFSC" },
  { slug: "emec-588", short: "UTFPR" },
  { slug: "emec-583", short: "UFC" },
  { slug: "emec-17", short: "UFU" },
  { slug: "emec-576", short: "UFJF" },
  { slug: "emec-694", short: "UFMS" },
  { slug: "emec-569", short: "UFPA" },
  { slug: "emec-2564", short: "UFCG" },
  { slug: "emec-1", short: "UFMT" },
  { slug: "emec-3", short: "UFS" },
  { slug: "emec-548", short: "UFMA" },
  { slug: "emec-57", short: "UEM" },
  { slug: "emec-338", short: "PUC Minas" },
  { slug: "emec-10", short: "PUCPR" },
  { slug: "emec-633", short: "IME" },
];

const UFRJ = "emec-586";

/** Matérias da UFRJ, na ordem em que uma depende da outra. */
const ufrjCourses: Course[] = [
  // UFRJ: o conteúdo das três provas, na ordem do curso
  course({
    slug: "ufrj-pre-calculo",
    area: "calculo",
    institution: UFRJ,
    title: "Pré-Cálculo",
    summary: "Matemática básica e Pré-Cálculo da UFRJ, da P1 à P3.",
    modules: [
      {
        title: "Matemática básica",
        symbol: "½",
        lessons: [
          numeros,
          {
            ...algebra,
            title: "Potenciação e radiciação",
            summary:
              "Potências, raízes, fatoração, frações algébricas e racionalização.",
          },
          porcentagem,
          vetoresMatrizes,
          { ...funcoesBasicas, title: "Introdução às funções" },
          triangulos,
        ],
      },
      {
        title: "Pré-Cálculo",
        symbol: "f(x)",
        lessons: [
          polinomios,
          {
            ...funcoesUfrj,
            title: "Funções modular, exponencial e logarítmica",
          },
          inequacoes,
          trigonometria,
          equacoesP3,
          { ...funcoesP3, title: "Funções trigonométricas" },
        ],
      },
    ],
  }),
  course({
    slug: "ufrj-calculo-1",
    area: "calculo",
    institution: UFRJ,
    title: "Cálculo 1",
    summary:
      "Limites, derivadas, integrais e suas aplicações, na ordem da UFRJ.",
    modules: [
      {
        // a P1 da UFRJ cobra limites, continuidade e assíntotas
        title: "Limites",
        symbol: "∞",
        lessons: [limites],
      },
      {
        title: "Derivadas",
        symbol: "x′",
        lessons: [
          withExtra(derivadasDeFuncoes, extraDerivadasDeFuncoes),
          withExtra(tecnicasDeDerivacao, extraTecnicasDeDerivacao),
        ],
      },
      {
        title: "Aplicação de derivadas",
        symbol: "dx",
        lessons: [
          withExtra(lhopital, extraLhopital),
          withExtra(taxas, extraTaxas),
          withExtra(esboco, extraEsboco),
        ],
      },
      {
        title: "Integrais",
        symbol: "∫",
        lessons: [
          withExtra(tfc, extraTfc),
          withExtra(metodos1, extraMetodos1),
          withExtra(
            { ...tecnicas, title: "Métodos de Integração – Parte II" },
            extraMetodos2,
          ),
          withExtra(improprias1, extraImproprias),
        ],
      },
      {
        title: "Aplicação de integrais",
        symbol: "∬",
        lessons: [withExtra(volumes, extraVolumes), withExtra(arco, extraArco)],
      },
    ],
  }),
  course({
    slug: "ufrj-calculo-2",
    area: "calculo",
    institution: UFRJ,
    title: "Cálculo 2",
    summary:
      "Técnicas de integração, impróprias, séries e equações diferenciais.",
    lessons: [tecnicas, improprias, series, edo],
  }),
  course({
    slug: "ufrj-calculo-3",
    area: "calculo",
    institution: UFRJ,
    title: "Cálculo 3",
    summary:
      "Integrais duplas e triplas, integrais de linha (Green e campos conservativos) e integrais de superfície (Stokes e Gauss).",
    modules: calculo3Modules(),
  }),
  course({
    slug: "ufrj-calculo-4",
    area: "calculo",
    institution: UFRJ,
    title: "Cálculo 4",
    summary:
      "Sequências e séries, séries de potência, EDOs de 2ª ordem, transformada de Laplace, séries de Fourier e EDPs.",
    modules: [
      {
        title: "Sequências e Séries",
        symbol: "aₙ",
        lessons: [c4LimiteSequencia, c4IntroSeries, c4Criterios1, c4Criterios2],
      },
      {
        title: "Série de Potência",
        symbol: "Σ",
        lessons: [c4SeriesPotencia, c4Taylor, c4EdoSeries],
      },
      {
        title: "EDO de 2ª Ordem",
        symbol: "y″",
        lessons: [c4EdoHomogenea, c4EdoAplicacao],
      },
      {
        title: "Transformada de Laplace",
        symbol: "ℒ",
        lessons: [
          c4Laplace1,
          c4Laplace2,
          c4LaplaceInversa,
          c4LaplaceTopicos,
          c4LaplaceEdo,
        ],
      },
      {
        title: "Série de Fourier e EDP",
        symbol: "uₓₓ",
        lessons: [
          c4Fourier,
          c4ValorContorno,
          c4Calor,
          c4Onda,
          c4Laplace2D,
          c4EdpQuaisquer,
        ],
      },
    ],
  }),
  course({
    slug: "ufrj-algebra-linear",
    area: "algebra-linear",
    institution: UFRJ,
    title: "Álgebra Linear",
    summary:
      "Matrizes, sistemas, determinantes, espaços vetoriais, transformações, autovalores e produto interno.",
    modules: [
      {
        title: "Matrizes e sistemas lineares",
        symbol: "A",
        lessons: [
          matrizesOperacoes,
          parametrizacao,
          sistemasLineares,
          nucleoImagem,
        ],
      },
      {
        title: "Determinantes",
        symbol: "det",
        lessons: [determinantes, determinantesAplicacoes],
      },
      {
        title: "Vetores",
        symbol: "v",
        lessons: [vetoresPlanoEspaco, vetoresRn],
      },
      {
        title: "Espaços vetoriais e transformações lineares",
        symbol: "T",
        lessons: [
          espacosVetoriais,
          basesDimensao,
          operacoesSubespacos,
          transformacoesLineares,
          representacoesTL,
          compostaInversa,
          transformacoesGeometricas,
        ],
      },
      {
        title: "Autovalores, autovetores e diagonalização",
        symbol: "λ",
        lessons: [autovalores, diagonalizacao, diagonalizacaoAplicacoes],
      },
      {
        title: "Produto interno",
        symbol: "⟨,⟩",
        lessons: [
          produtoInterno,
          basesOrtogonais,
          complementoOrtogonal,
          projecaoReflexao,
          minimosQuadrados,
        ],
      },
    ],
  }),
  course({
    slug: "ufrj-quimica",
    area: "quimica",
    institution: UFRJ,
    title: "Química",
    summary:
      "Química geral, analítica, orgânica, físico-química, funções inorgânicas e química nuclear.",
    modules: [
      {
        title: "Química Geral",
        symbol: "H₂O",
        lessons: [
          estruturaAtomica,
          tabelaPeriodica,
          ligacoes,
          interacoesIntermoleculares,
          estequiometria,
          solucoes,
          termoquimica,
          equilibriosFisicos,
          cineticaQuimica,
        ],
      },
      {
        title: "Química Analítica",
        symbol: "pH",
        lessons: [equilibrioQuimico, analises, estatisticaAnalitica],
      },
      {
        title: "Química Orgânica",
        symbol: "C",
        lessons: [introducaoOrganica, reatividadeOrganica],
      },
      {
        title: "Físico-Química",
        symbol: "ΔG",
        lessons: [
          termodinamica,
          fenomenosSuperficie,
          eletroquimica,
          cineticaAvancada,
        ],
      },
      {
        title: "Outros assuntos de Química",
        symbol: "α",
        lessons: [funcoesInorganicas, quimicaNuclear],
      },
    ],
  }),
  course({
    slug: "ufrj-probabilidade",
    area: "probabilidade",
    institution: UFRJ,
    title: "Probabilidade e Estatística",
    summary:
      "Probabilidades, variáveis aleatórias, estatística, intervalos de confiança e testes de hipóteses.",
    lessons: [
      calculoProbabilidades,
      variaveisAleatorias,
      estatisticaDescritiva,
      estimadores,
      testesHipoteses,
    ],
  }),
  course({
    slug: "ufrj-calculo-numerico",
    area: "calculo-numerico",
    institution: UFRJ,
    title: "Cálculo Numérico",
    summary:
      "Erros, zeros de funções, sistemas, interpolação, integração, EDOs e autovalores numéricos.",
    lessons: [
      erros,
      zeros,
      sistemasNumericos,
      interpolacao,
      integracaoNumerica,
      edoNumerica,
      autovaloresNumericos,
    ],
  }),
  course({
    slug: "ufrj-mecanica",
    area: "mecanica",
    institution: UFRJ,
    title: "Mecânica e Resistência dos Materiais",
    summary:
      "Estática, dinâmica, tensões, cargas axiais, torção, flexão, treliças, hiperestáticas e flambagem.",
    modules: [
      { title: "Mecânica", symbol: "F", lessons: [estatica, dinamica] },
      {
        title: "Resistência dos Materiais",
        symbol: "σ",
        lessons: [
          tensaoDeformacao,
          cargasAxiais,
          torcao,
          flexao,
          transformacaoTensoes,
          trelicas,
          hiperestaticas,
          linhaElastica,
        ],
      },
    ],
  }),
  course({
    slug: "ufrj-fenomenos",
    area: "fenomenos",
    institution: UFRJ,
    title: "Fenômenos de Transporte",
    summary:
      "Mecânica dos fluidos, transferência de calor e transferência de massa.",
    modules: [
      {
        title: "Mecânica dos Fluidos",
        symbol: "ρ",
        lessons: [
          estaticaFluidos,
          formaIntegral,
          analiseDiferencial,
          analiseDimensional,
          escoamentoInterno,
          escoamentoExterno,
          canalAberto,
          maquinasFluxo,
        ],
      },
      {
        title: "Transferência de Calor",
        symbol: "q",
        lessons: [conducao, conveccao, radiacao],
      },
      {
        title: "Transferência de Massa",
        symbol: "J",
        lessons: [fundamentosMassa, difusaoMassica, conveccaoMassica],
      },
    ],
  }),
  course({
    slug: "ufrj-eletrica",
    area: "eletrica",
    institution: UFRJ,
    title: "Elétrica",
    summary:
      "Circuitos CC, transitórios, CA monofásico e trifásico, circuitos magnéticos e transformadores.",
    lessons: [
      introEletricidade,
      circuitosCC,
      transitorio,
      caMonofasico,
      caTrifasico,
      circuitosMagneticos,
      transformadores,
    ],
  }),
  course({
    slug: "ufrj-operacoes-unitarias",
    area: "operacoes-unitarias",
    institution: UFRJ,
    title: "Operações Unitárias",
    summary:
      "Bombas e compressores, sistemas particulados, separação de partículas, colunas, destilação e agitação.",
    lessons: [
      bombasCompressores,
      sistemasParticulados,
      separacaoParticulas,
      colunasSeparacao,
      flashDestilacao,
      agitacao,
    ],
  }),
  course({
    slug: "ufrj-termodinamica",
    area: "termodinamica",
    institution: UFRJ,
    title: "Termodinâmica",
    summary:
      "Sistemas e volumes de controle, primeira e segunda leis, ciclos de potência, relações termodinâmicas, misturas, combustão e psicrometria.",
    lessons: [
      sistemasVolumesControle,
      primeiraLei,
      ciclosSegundaLei,
      misturasPsicrometria,
    ],
  }),
  course({
    slug: "ufrj-materiais",
    area: "materiais",
    institution: UFRJ,
    title: "Ciência dos Materiais",
    summary:
      "Propriedades, ligações e cristais, defeitos e deformação, falhas, diagramas e transformações de fases, tratamentos térmicos e ligas.",
    modules: [
      {
        title: "Estrutura e propriedades",
        symbol: "ε",
        lessons: [
          classificacaoMateriais,
          ligacoesMateriais,
          solidosCristalinos,
          defeitosDeformacao,
          falhas,
        ],
      },
      {
        title: "Fases, tratamentos e ligas",
        symbol: "γ",
        lessons: [
          diagramaFases,
          transformacoesFases,
          tratamentoTermico,
          ligasMetalicas,
        ],
      },
    ],
  }),
  course({
    slug: "ufrj-controle",
    area: "controle",
    institution: UFRJ,
    title: "Sistemas de Controle",
    summary:
      "Sistemas dinâmicos lineares, lugar das raízes, Bode, PID, espaço de estados e controle digital.",
    lessons: [sistemasDinamicos, controladorClassico, metodosControle],
  }),
  course({
    slug: "ufrj-programacao",
    area: "programacao",
    institution: UFRJ,
    title: "Programação",
    summary:
      "C, Python, Matlab e C++, do primeiro programa a ponteiros, classes e computação numérica.",
    lessons: [linguagemC, linguagemPython, linguagemMatlab, linguagemCpp],
  }),
  course({
    slug: "ufrj-fisica-basica",
    area: "fisica",
    institution: UFRJ,
    title: "Física Básica",
    summary:
      "Base essencial antes de Física 1: unidades, vetores, cinemática, leis de Newton, energia, termologia, ondas e eletricidade.",
    modules: [
      {
        title: "Medidas e Ferramentas",
        symbol: "SI",
        lessons: [fbUnidadesNotacao, fbVetoresBasico],
      },
      {
        title: "Cinemática Básica",
        symbol: "v",
        lessons: [fbMovimentoUniforme, fbMuvQuedaLivre],
      },
      {
        title: "Forças e Energia",
        symbol: "F",
        lessons: [fbLeisNewtonBasico, fbTrabalhoEnergiaPotencia],
      },
      {
        title: "Calor, Ondas e Eletricidade",
        symbol: "⚡",
        lessons: [fbTermologiaBasica, fbOndasEletricidadeBasica],
      },
    ],
  }),
  course({
    slug: "ufrj-fisica-1",
    area: "fisica",
    institution: UFRJ,
    title: "Física 1",
    summary:
      "Vetores, cinemática, leis de Newton, energia, sistemas de partículas e dinâmica de rotação.",
    modules: [
      { title: "Grandezas Físicas", symbol: "m", lessons: [f1Vetores] },
      {
        title: "Cinemática Retilínea",
        symbol: "g",
        lessons: [f1Velocidade, f1MRUV, f1Mov2D, f1Lancamento, f1Relativo],
      },
      {
        title: "Cinemática Angular",
        symbol: "ω",
        lessons: [f1MCU, f1CircularAcelerado],
      },
      {
        title: "Leis de Newton",
        symbol: "F",
        lessons: [
          f1LeisNewton,
          f1PesoNormalTracao,
          f1Atrito,
          f1ElasticaCentripeta,
        ],
      },
      {
        title: "Energia",
        symbol: "K",
        lessons: [
          f1EnergiaCineticaPotencial,
          f1ConservacaoEnergia,
          f1Trabalho,
          f1ConservativasNao,
          f1EnergiaForca,
        ],
      },
      {
        title: "Sistemas de Partículas",
        symbol: "p",
        lessons: [
          f1MomentoImpulso,
          f1ConservacaoMomento,
          f1Colisoes,
          f1CentroMassa,
        ],
      },
      {
        title: "Dinâmica de Rotação",
        symbol: "I",
        lessons: [f1MomentoInercia, f1Torque, f1MomentoAngular],
      },
    ],
  }),
  course({
    slug: "ufrj-fisica-2",
    area: "fisica",
    institution: UFRJ,
    title: "Física 2",
    summary:
      "Fluidos, termodinâmica, oscilações (MHS e MHA) e ondas mecânicas.",
    modules: [
      {
        title: "Fluidos",
        symbol: "ρ",
        lessons: [f2IntroFluidos, f2Hidrostatica, f2Hidrodinamica],
      },
      {
        title: "Termodinâmica",
        symbol: "T",
        lessons: [
          f2Temperatura,
          f2Calor,
          f2GasesIdeais,
          f2PrimeiraLei,
          f2Maquinas,
          f2SegundaLei,
        ],
      },
      {
        title: "MHS e MHA",
        symbol: "k",
        lessons: [
          f2IntroMHS,
          f2MassaMola,
          f2EnergiaMHS,
          f2Pendulos,
          f2MHAForcadas,
        ],
      },
      {
        title: "Ondas",
        symbol: "λ",
        lessons: [
          f2IntroOndas,
          f2OndasCorda,
          f2Interferencia,
          f2OndasSonoras,
          f2TubosBatimentos,
          f2Doppler,
        ],
      },
    ],
  }),
  course({
    slug: "ufrj-fisica-3",
    area: "fisica",
    institution: UFRJ,
    title: "Física 3",
    summary:
      "Eletrostática, circuitos elétricos e magnetismo, até indução e circuitos CA.",
    modules: [
      {
        title: "Eletricidade",
        symbol: "E",
        lessons: [
          f3Cargas,
          f3CampoPontual,
          f3CampoExtensos,
          f3Gauss,
          f3Potencial,
          f3Capacitores,
        ],
      },
      {
        title: "Circuitos Elétricos",
        symbol: "i",
        lessons: [f3Corrente, f3ResistenciaOhm, f3PotenciaFem],
      },
      {
        title: "Magnetismo",
        symbol: "B",
        lessons: [
          f3CampoForcaMagnetica,
          f3BiotSavart,
          f3Ampere,
          f3FaradayLenz,
          f3Inducao,
          f3CircuitosCA,
        ],
      },
    ],
  }),
  course({
    slug: "ufrj-fisica-4",
    area: "fisica",
    institution: UFRJ,
    title: "Física 4",
    summary:
      "Ondas eletromagnéticas e luz, óptica geométrica e física, relatividade e física quântica.",
    modules: [
      {
        title: "Ondas Eletromagnéticas e Luz",
        symbol: "c",
        lessons: [
          f4IntroOndasEM,
          f4EnergiaPoynting,
          f4MomentoPressao,
          f4Polarizacao,
        ],
      },
      {
        title: "Fenômenos da Luz",
        symbol: "θ",
        lessons: [f4RefracaoReflexao, f4EfeitosRefracao],
      },
      {
        title: "Óptica Física",
        symbol: "a",
        lessons: [
          f4Interferencia,
          f4FilmesFinos,
          f4Difracao,
          f4MultiplasFendas,
          f4Redes,
        ],
      },
      {
        title: "Relatividade",
        symbol: "γ",
        lessons: [
          f4TempoDistancia,
          f4Lorentz,
          f4DopplerRelativistico,
          f4MomentoEnergiaRel,
        ],
      },
      {
        title: "Quântica",
        symbol: "ψ",
        lessons: [
          f4Fotons,
          f4CorpoNegroCompton,
          f4Bohr,
          f4Dualidade,
          f4Schrodinger,
        ],
      },
    ],
  }),
];

/** Resumos sem citar a faculdade, para a versão geral. */
const GENERAL_SUMMARY: Record<string, string> = {
  "ufrj-pre-calculo":
    "Matemática básica e Pré-Cálculo: números, álgebra, funções, polinômios e trigonometria.",
  "ufrj-calculo-1":
    "Limites, derivadas, integrais e suas aplicações, do zero ao nível de prova.",
};

/**
 * A versão geral (sem faculdade) tem exatamente as mesmas aulas e questões da
 * UFRJ, só que sem as provas anteriores e as listas, que são da faculdade.
 * O slug é o mesmo sem o "ufrj-" (Pré-Cálculo e Cálculo 1 a 3 mantêm o slug
 * antigo, então o progresso e os flashcards de quem já estudava continuam).
 */
const generalCourses: Course[] = ufrjCourses.map(
  ({ institution: _institution, ...item }) => ({
    ...item,
    slug: item.slug.replace(/^ufrj-/, ""),
    summary: GENERAL_SUMMARY[item.slug] ?? item.summary,
  }),
);

const UFF = "emec-572";

/** Uma aula de um curso da UFRJ, já com as explicações dos exercícios. */
function ufrjLesson(courseSlug: string, lessonSlug: string): Lesson {
  const lesson =
    ufrjCourses
      .find((item) => item.slug === courseSlug)
      ?.lessons.find((item) => item.slug === lessonSlug) ??
    (courseSlug === "ufrj-calculo-3" ? CALCULO_3_SOURCES[lessonSlug] : undefined);
  if (!lesson) throw new Error(`Aula ${courseSlug}/${lessonSlug} não existe.`);
  return lesson;
}

/** Matérias da UFF, na divisão de aulas da UFF, com o conteúdo que já existe. */
const uffCalculo1a = course({
  slug: "uff-calculo-1a",
  area: "calculo",
  institution: UFF,
  title: "Cálculo IA",
  summary:
    "Pré-Cálculo, limites, derivadas, Taylor e integrais, na ordem da UFF.",
  modules: calculo1aModules({ ufrj: ufrjLesson, derivadas, integrais }),
});

function uff1aLesson(lessonSlug: string): Lesson {
  const lesson = uffCalculo1a.lessons.find((item) => item.slug === lessonSlug);
  if (!lesson) throw new Error(`Aula uff-calculo-1a/${lessonSlug} não existe.`);
  return lesson;
}

const uffCalculo2b = course({
  slug: "uff-calculo-2b",
  area: "calculo",
  institution: UFF,
  title: "Cálculo IIB",
  summary:
    "Cônicas, planos, funções de várias variáveis, otimização e Taylor, na ordem da UFF.",
  modules: calculo2bModules({ ufrj: ufrjLesson }),
});

function uff2bLesson(lessonSlug: string): Lesson {
  const lesson = uffCalculo2b.lessons.find((item) => item.slug === lessonSlug);
  if (!lesson) throw new Error(`Aula uff-calculo-2b/${lessonSlug} não existe.`);
  return lesson;
}

const uffCourses: Course[] = [
  uffCalculo1a,
  course({
    slug: "uff-calculo-2a",
    area: "calculo",
    institution: UFF,
    title: "Cálculo IIA",
    summary:
      "Integrais, aplicações de integrais e EDOs de 1ª e 2ª ordem, na ordem da UFF.",
    modules: calculo2aModules({
      ufrj: ufrjLesson,
      uff1a: uff1aLesson,
      integrais,
    }),
  }),
  uffCalculo2b,
  course({
    slug: "uff-calculo-3a",
    area: "calculo",
    institution: UFF,
    title: "Cálculo IIIA",
    summary: "Integrais duplas e triplas e cônicas, na ordem da UFF.",
    modules: calculo3aModules({ ufrj: ufrjLesson, uff2b: uff2bLesson }),
  }),
  course({
    slug: "uff-equacoes-diferenciais",
    area: "calculo",
    institution: UFF,
    title: "Equações Diferenciais",
    summary:
      "Sequências e séries, séries de potência, transformada de Laplace e sistemas de EDO, na ordem da UFF.",
    modules: equacoesDiferenciaisModules({ ufrj: ufrjLesson }),
  }),
  course({
    slug: "uff-fisica-basica",
    area: "fisica",
    institution: UFF,
    title: "Física Básica",
    summary:
      "Base essencial antes de Física 1: unidades, vetores, cinemática, leis de Newton, energia, termologia, ondas e eletricidade.",
    modules: [
      {
        title: "Medidas e Ferramentas",
        symbol: "SI",
        lessons: [fbUnidadesNotacao, fbVetoresBasico],
      },
      {
        title: "Cinemática Básica",
        symbol: "v",
        lessons: [fbMovimentoUniforme, fbMuvQuedaLivre],
      },
      {
        title: "Forças e Energia",
        symbol: "F",
        lessons: [fbLeisNewtonBasico, fbTrabalhoEnergiaPotencia],
      },
      {
        title: "Calor, Ondas e Eletricidade",
        symbol: "⚡",
        lessons: [fbTermologiaBasica, fbOndasEletricidadeBasica],
      },
    ],
  }),
  course({
    slug: "uff-fisica-1",
    area: "fisica",
    institution: UFF,
    title: "Física 1",
    summary:
      "Cinemática, leis de Newton, sistemas de partículas, energia, rotação, gravitação e MHS, na ordem da UFF.",
    modules: fisica1Modules({ ufrj: ufrjLesson }),
  }),
  course({
    slug: "uff-fisica-2",
    area: "fisica",
    institution: UFF,
    title: "Física 2",
    summary:
      "Eletricidade, circuitos, magnetismo e ondas eletromagnéticas, na ordem da UFF.",
    modules: fisica2Modules({ ufrj: ufrjLesson }),
  }),
];

/** Em cada área, a ordem do array é a ordem em que as matérias aparecem. */
const UERJ = "emec-547";

/** Matérias da UERJ, na divisão de aulas da UERJ, com o conteúdo que já existe. */
const uerjCalculo1 = course({
  slug: "uerj-calculo-1",
  area: "calculo",
  institution: UERJ,
  title: "Cálculo I",
  summary:
    "Pré-Cálculo, limites, derivadas e suas aplicações e integrais, na ordem da UERJ.",
  modules: calculo1UerjModules({ ufrj: ufrjLesson, derivadas, integrais }),
});

function findLesson(item: Course, lessonSlug: string): Lesson {
  const lesson = item.lessons.find((entry) => entry.slug === lessonSlug);
  if (!lesson) throw new Error(`Aula ${item.slug}/${lessonSlug} não existe.`);
  return lesson;
}

/** Uma aula de um curso da UFF. */
function uffLesson(courseSlug: string, lessonSlug: string): Lesson {
  const item = uffCourses.find((entry) => entry.slug === courseSlug);
  if (!item) throw new Error(`Curso ${courseSlug} não existe.`);
  return findLesson(item, lessonSlug);
}

/** Matérias da UERJ, na divisão de aulas da UERJ, com o conteúdo que já existe. */
const uerjCourses: Course[] = [
  uerjCalculo1,
  course({
    slug: "uerj-calculo-2",
    area: "calculo",
    institution: UERJ,
    title: "Cálculo II",
    summary:
      "Integrais e aplicações, funções de várias variáveis, integrais duplas e triplas e funções vetoriais, na ordem da UERJ.",
    modules: calculo2UerjModules({
      uerj1: (lessonSlug) => findLesson(uerjCalculo1, lessonSlug),
      uff: uffLesson,
      ufrj: ufrjLesson,
    }),
  }),
  course({
    slug: "uerj-calculo-3",
    area: "calculo",
    institution: UERJ,
    title: "Cálculo III",
    summary:
      "Curvas, funções vetoriais, integrais duplas e triplas e integrais de linha e de superfície, na ordem da UERJ.",
    modules: calculo3UerjModules({ uff: uffLesson, ufrj: ufrjLesson }),
  }),
  course({
    slug: "uerj-equacoes-diferenciais",
    area: "calculo",
    institution: UERJ,
    title: "Equações Diferenciais Ordinárias",
    summary:
      "EDOs de 1ª e 2ª ordem, sistemas de EDO, equações de diferença e Transformada de Laplace, na ordem da UERJ.",
    modules: equacoesDiferenciaisUerjModules({ uff: uffLesson, ufrj: ufrjLesson }),
  }),
  course({
    slug: "uerj-fisica-1",
    area: "fisica",
    institution: UERJ,
    title: "Física 1",
    summary:
      "Grandezas físicas, cinemática, leis de Newton, energia, sistemas de partículas e rotação, na ordem da UERJ.",
    modules: fisica1UerjModules(ufrjLesson),
  }),
  course({
    slug: "uerj-fisica-2",
    area: "fisica",
    institution: UERJ,
    title: "Física 2",
    summary: "Fluidos, MHS, ondas e termodinâmica, na ordem da UERJ.",
    modules: fisica2UerjModules(ufrjLesson),
  }),
  course({
    slug: "uerj-fisica-3",
    area: "fisica",
    institution: UERJ,
    title: "Física 3",
    summary: "Eletricidade, circuitos elétricos e magnetismo, na ordem da UERJ.",
    modules: fisica3UerjModules(ufrjLesson),
  }),
];

const UFRRJ = "emec-574";

/** Uma aula de um curso da UFF ou da UERJ. */
function uffOrUerjLesson(courseSlug: string, lessonSlug: string): Lesson {
  const item = [...uffCourses, ...uerjCourses].find((entry) => entry.slug === courseSlug);
  if (!item) throw new Error(`Curso ${courseSlug} não existe.`);
  return findLesson(item, lessonSlug);
}

function uerjCourse(slug: string): Course {
  const item = uerjCourses.find((entry) => entry.slug === slug);
  if (!item) throw new Error(`Curso ${slug} não existe.`);
  return item;
}

/** Matérias da UFRRJ, na divisão de aulas da UFRRJ, com o conteúdo que já existe. */
const ufrrjCourses: Course[] = [
  course({
    slug: "ufrrj-calculo-1",
    area: "calculo",
    institution: UFRRJ,
    title: "Cálculo 1",
    summary:
      "Lógica, Pré-Cálculo, limites, derivadas e aplicações, integrais e áreas, na ordem da UFRRJ.",
    modules: calculo1UfrrjModules(uerjCalculo1, uffOrUerjLesson),
  }),
  course({
    slug: "ufrrj-calculo-2",
    area: "calculo",
    institution: UFRRJ,
    title: "Cálculo 2",
    summary:
      "Aplicações de integrais, EDOs de 1ª e 2ª ordem, curvas e superfícies e funções de várias variáveis, na ordem da UFRRJ.",
    modules: calculo2UfrrjModules(uffOrUerjLesson),
  }),
  course({
    slug: "ufrrj-calculo-3",
    area: "calculo",
    institution: UFRRJ,
    title: "Cálculo 3",
    summary:
      "Integrais duplas e triplas e integrais de linha e de superfície, na ordem da UFRRJ.",
    modules: calculo3UfrrjModules(uffOrUerjLesson),
  }),
  course({
    slug: "ufrrj-fisica-1",
    area: "fisica",
    institution: UFRRJ,
    title: "Física 1",
    summary:
      "Grandezas físicas, cinemática, leis de Newton, energia, sistemas de partículas e rotação, na ordem da UFRRJ.",
    modules: fisica1UfrrjModules(uerjCourse("uerj-fisica-1"), ufrjLesson),
  }),
  course({
    slug: "ufrrj-fisica-2",
    area: "fisica",
    institution: UFRRJ,
    title: "Física 2",
    summary: "Gravitação, MHS, fluidos, ondas e termodinâmica, na ordem da UFRRJ.",
    modules: fisica2UfrrjModules(ufrjLesson),
  }),
  course({
    slug: "ufrrj-fisica-3",
    area: "fisica",
    institution: UFRRJ,
    title: "Física 3",
    summary:
      "Eletricidade, circuitos, magnetismo e introdução às ondas eletromagnéticas, na ordem da UFRRJ.",
    modules: fisica3UfrrjModules(uerjCourse("uerj-fisica-3"), ufrjLesson),
  }),
];

const CEFET_RJ = "emec-593";

/** Uma aula de qualquer curso da UFRJ, UFF, UERJ, UFRRJ ou PUC-Rio. */
function anyLesson(courseSlug: string, lessonSlug: string): Lesson {
  if (courseSlug.startsWith("ufrj-")) return ufrjLesson(courseSlug, lessonSlug);
  // a PUC-Rio é definida mais abaixo: só é consultada por quem vem depois dela
  const pool = courseSlug.startsWith("puc-rio-")
    ? pucRioCourses
    : [...uffCourses, ...uerjCourses, ...ufrrjCourses];
  const item = pool.find(
    (entry) => entry.slug === courseSlug,
  );
  if (!item) throw new Error(`Curso ${courseSlug} não existe.`);
  return findLesson(item, lessonSlug);
}

/** Matérias do CEFET/RJ, na divisão de aulas do CEFET/RJ, com o conteúdo que já existe. */
const cefetRjCourses: Course[] = [
  course({
    slug: "cefet-rj-calculo-a-uma-variavel",
    area: "calculo",
    institution: CEFET_RJ,
    title: "Cálculo a Uma Variável",
    summary:
      "Lógica, Pré-Cálculo, limites, derivadas e aplicações, integrais e suas aplicações, na ordem do CEFET/RJ.",
    modules: calculoUmaVariavelModules(anyLesson),
  }),
  course({
    slug: "cefet-rj-calculo-a-varias-variaveis",
    area: "calculo",
    institution: CEFET_RJ,
    title: "Cálculo a Várias Variáveis",
    summary:
      "Curvas e superfícies, funções de várias variáveis e integrais duplas e triplas, na ordem do CEFET/RJ.",
    modules: calculoVariasVariaveisModules(anyLesson),
  }),
  course({
    slug: "cefet-rj-calculo-vetorial",
    area: "calculo",
    institution: CEFET_RJ,
    title: "Cálculo Vetorial",
    summary: "Integrais de linha e de superfície, Green, Stokes e Gauss, na ordem do CEFET/RJ.",
    modules: calculoVetorialModules(anyLesson),
  }),
  course({
    slug: "cefet-rj-equacoes-diferenciais-ordinarias",
    area: "calculo",
    institution: CEFET_RJ,
    title: "Equações Diferenciais Ordinárias (EDO)",
    summary:
      "EDOs de 1ª e 2ª ordem, Transformada de Laplace e sistemas de EDO, na ordem do CEFET/RJ.",
    modules: edoModules(anyLesson),
  }),
  course({
    slug: "cefet-rj-equacoes-diferenciais-parciais-e-series",
    area: "calculo",
    institution: CEFET_RJ,
    title: "Equações Diferenciais Parciais e Séries",
    summary: "Séries, séries de potência, série de Fourier e EDPs, na ordem do CEFET/RJ.",
    modules: edpESeriesModules(anyLesson),
  }),
  course({
    slug: "cefet-rj-mecanica-basica",
    area: "fisica",
    institution: CEFET_RJ,
    title: "Mecânica Básica",
    summary:
      "Grandezas, cinemática, leis de Newton, energia, sistemas de partículas, rotação, gravitação e MHS, na ordem do CEFET/RJ.",
    modules: mecanicaBasicaModules(anyLesson),
  }),
  course({
    slug: "cefet-rj-fisica-termica",
    area: "fisica",
    institution: CEFET_RJ,
    title: "Física Térmica",
    summary: "Fluidos e termodinâmica, na ordem do CEFET/RJ.",
    modules: fisicaTermicaModules(anyLesson),
  }),
  course({
    slug: "cefet-rj-eletricidade-basica",
    area: "fisica",
    institution: CEFET_RJ,
    title: "Eletricidade Básica",
    summary: "Eletricidade e magnetismo, na ordem do CEFET/RJ.",
    modules: eletricidadeBasicaModules(anyLesson),
  }),
];

const PUC_RIO = "emec-528";

/** Matérias da PUC-Rio, na divisão de aulas da PUC-Rio, com o conteúdo que já existe. */
const pucRioCourses: Course[] = [
  course({
    slug: "puc-rio-calculo-b-mat1158",
    area: "calculo",
    institution: PUC_RIO,
    title: "Cálculo B (MAT1158)",
    summary:
      "Pré-Cálculo, limites, derivadas, integrais e suas aplicações e EDOs de 1ª ordem, na ordem da PUC-Rio.",
    modules: calculoBModules(anyLesson),
  }),
  course({
    slug: "puc-rio-calculo-1-mat1161",
    area: "calculo",
    institution: PUC_RIO,
    title: "Cálculo 1 (MAT1161)",
    summary:
      "Pré-Cálculo, limites, derivadas e aplicações, integrais, áreas e volumes, na ordem da PUC-Rio.",
    modules: calculo1PucModules(anyLesson),
  }),
  course({
    slug: "puc-rio-calculo-2-mat1162",
    area: "calculo",
    institution: PUC_RIO,
    title: "Cálculo 2 (MAT1162)",
    summary:
      "Curvas e superfícies, funções de várias variáveis e integrais duplas e triplas, na ordem da PUC-Rio.",
    modules: calculo2PucModules(anyLesson),
  }),
  course({
    slug: "puc-rio-calculo-3-mat1163",
    area: "calculo",
    institution: PUC_RIO,
    title: "Cálculo 3 (MAT1163)",
    summary:
      "Funções vetoriais, várias variáveis, integrais múltiplas, de linha e de superfície, na ordem da PUC-Rio.",
    modules: calculo3PucModules(anyLesson),
  }),
  course({
    slug: "puc-rio-calculo-4-mat1154",
    area: "calculo",
    institution: PUC_RIO,
    title: "Cálculo 4 (MAT1154)",
    summary:
      "Sequências e séries, séries de potência, EDOs de 1ª e 2ª ordem e sistemas de EDO, na ordem da PUC-Rio.",
    modules: calculo4PucModules(anyLesson),
  }),
  course({
    slug: "puc-rio-calculo-a-uma-variavel-a",
    area: "calculo",
    institution: PUC_RIO,
    title: "Cálculo a uma Variável A",
    summary:
      "Funções, derivadas e aplicações de derivadas, na ordem da PUC-Rio.",
    modules: calculoUmaVariavelAModules(anyLesson),
  }),
  course({
    slug: "puc-rio-fisica-b-fis1026",
    area: "fisica",
    institution: PUC_RIO,
    title: "Física B (FIS1026)",
    summary:
      "Cinemática, energia, sistemas de partículas, estática, leis de Newton e rotação, na ordem da PUC-Rio.",
    modules: fisicaBModules(anyLesson),
  }),
  course({
    slug: "puc-rio-fisica-1-fis1033",
    area: "fisica",
    institution: PUC_RIO,
    title: "Física 1 (FIS1033)",
    summary:
      "Cinemática, leis de Newton, energia, sistemas de partículas e rotação, na ordem da PUC-Rio.",
    modules: fisica1PucModules(anyLesson),
  }),
  course({
    slug: "puc-rio-fisica-2-fis1041",
    area: "fisica",
    institution: PUC_RIO,
    title: "Física 2 (FIS1041)",
    summary:
      "Fluidos, MHS, ondas e termodinâmica, na ordem da PUC-Rio.",
    modules: fisica2PucModules(anyLesson),
  }),
  course({
    slug: "puc-rio-fisica-3-fis1051",
    area: "fisica",
    institution: PUC_RIO,
    title: "Física 3 (FIS1051)",
    summary:
      "Eletricidade, circuitos elétricos e magnetismo, na ordem da PUC-Rio.",
    modules: uerjCourse("uerj-fisica-3").modules,
  }),
  course({
    slug: "puc-rio-fisica-4-fis1061",
    area: "fisica",
    institution: PUC_RIO,
    title: "Física 4 (FIS1061)",
    summary:
      "Óptica, ondas eletromagnéticas, relatividade e física quântica, na ordem da PUC-Rio.",
    modules: fisica4PucModules(anyLesson),
  }),
  course({
    slug: "puc-rio-mecanica-newtoniana-a-fis1025",
    area: "fisica",
    institution: PUC_RIO,
    title: "Mecânica Newtoniana A (FIS1025)",
    summary:
      "Grandezas físicas, cinemática retilínea e cinemática angular, na ordem da PUC-Rio.",
    modules: mecanicaNewtonianaAModules(anyLesson),
  }),
];

const ESTACIO = "emec-163";

/** Matérias da Estácio (UNESA), na divisão de aulas da Estácio, com o conteúdo que já existe. */
const estacioCourses: Course[] = [
  course({
    slug: "estacio-matematica-basica",
    area: "calculo",
    institution: ESTACIO,
    title: "Matemática Básica",
    summary:
      "Frações, potências, razão e proporção, porcentagem, vetores, triângulos e funções, na ordem da Estácio.",
    modules: matematicaBasicaModules(anyLesson),
  }),
  course({
    slug: "estacio-pre-calculo",
    area: "calculo",
    institution: ESTACIO,
    title: "Pré-Cálculo",
    summary:
      "Polinômios, trigonometria, equações, funções e inequações, na ordem da Estácio.",
    modules: preCalculoModules(anyLesson),
  }),
  course({
    slug: "estacio-limites-derivadas-e-integrais",
    area: "calculo",
    institution: ESTACIO,
    title: "Limites, Derivadas e Integrais",
    summary:
      "Semana do Cálculo: limites, derivadas e integrais em 7 aulas, na ordem da Estácio.",
    modules: limitesDerivadasIntegraisModules(anyLesson),
  }),
  course({
    slug: "estacio-edo-e-transformada-de-laplace",
    area: "calculo",
    institution: ESTACIO,
    title: "EDO e Transformada de Laplace",
    summary:
      "Semana do Cálculo: EDOs de 1ª e 2ª ordem e Transformada de Laplace, na ordem da Estácio.",
    modules: edoELaplaceModules(anyLesson),
  }),
  course({
    slug: "estacio-funcoes-vetoriais-varias-variaveis-e-integrais-multiplas",
    area: "calculo",
    institution: ESTACIO,
    title: "Funções Vetoriais, de Várias Variáveis e Integrais Múltiplas",
    summary:
      "Semana do Cálculo: funções vetoriais, várias variáveis, integrais múltiplas e cálculo vetorial, na ordem da Estácio.",
    modules: funcoesVetoriaisEIntegraisMultiplasModules(anyLesson),
  }),
  course({
    slug: "estacio-bases-matematicas-para-engenharia",
    area: "calculo",
    institution: ESTACIO,
    title: "Bases Matemáticas para Engenharia",
    summary:
      "Pré-Cálculo e limites, na ordem da Estácio.",
    modules: basesMatematicasModules(anyLesson),
  }),
  course({
    slug: "estacio-analise-das-variacoes",
    area: "calculo",
    institution: ESTACIO,
    title: "Análise das Variações",
    summary:
      "Polinômios, trigonometria, equações e funções, na ordem da Estácio.",
    modules: analiseDasVariacoesModules(anyLesson),
  }),
  course({
    slug: "estacio-calculo-diferencial-e-integral-1",
    area: "calculo",
    institution: ESTACIO,
    title: "Cálculo Diferencial e Integral I",
    summary:
      "Derivadas e aplicações, integrais e aplicações, na ordem da Estácio.",
    modules: cdi1Modules(anyLesson),
  }),
  course({
    slug: "estacio-calculo-diferencial-e-integral-2",
    area: "calculo",
    institution: ESTACIO,
    title: "Cálculo Diferencial e Integral II",
    summary:
      "Curvas, várias variáveis, integrais duplas, triplas e de linha, na ordem da Estácio.",
    modules: cdi2Modules(anyLesson),
  }),
  course({
    slug: "estacio-calculo-diferencial-e-integral-3",
    area: "calculo",
    institution: ESTACIO,
    title: "Cálculo Diferencial e Integral III",
    summary:
      "EDOs, Transformada de Laplace, séries e série de Fourier, na ordem da Estácio.",
    modules: cdi3Modules(anyLesson),
  }),
  course({
    slug: "estacio-cinematica-leis-de-newton-e-energia",
    area: "fisica",
    institution: ESTACIO,
    title: "Cinemática, Leis de Newton e Energia",
    summary:
      "Semana do Cálculo: cinemática, leis de Newton e energia, na ordem da Estácio.",
    modules: cinematicaNewtonEnergiaModules(anyLesson),
  }),
  course({
    slug: "estacio-fluidos-e-termodinamica",
    area: "fisica",
    institution: ESTACIO,
    title: "Fluidos e Termodinâmica",
    summary:
      "Semana do Cálculo: fluidos, temperatura, calor e termodinâmica, na ordem da Estácio.",
    modules: fluidosETermodinamicaModules(anyLesson),
  }),
  course({
    slug: "estacio-eletrostatica-circuitos-e-eletromagnetismo",
    area: "fisica",
    institution: ESTACIO,
    title: "Eletrostática, Circuitos e Eletromagnetismo",
    summary:
      "Semana do Cálculo: eletrostática, circuitos e eletromagnetismo, na ordem da Estácio.",
    modules: eletrostaticaCircuitosEletromagnetismoModules(anyLesson),
  }),
  course({
    slug: "estacio-bases-fisicas-para-engenharia",
    area: "fisica",
    institution: ESTACIO,
    title: "Bases Físicas para Engenharia",
    summary:
      "Grandezas, cinemática, Newton, energia, fluidos, calor, eletricidade e circuitos, na ordem da Estácio.",
    modules: basesFisicasModules(anyLesson),
  }),
  course({
    slug: "estacio-fisica-teorica-experimental-1",
    area: "fisica",
    institution: ESTACIO,
    title: "Física Teórica Experimental I",
    summary:
      "Vetores, cinemática, leis de Newton, energia e sistemas de partículas, na ordem da Estácio.",
    modules: fte1Modules(anyLesson),
  }),
  course({
    slug: "estacio-fisica-teorica-experimental-2",
    area: "fisica",
    institution: ESTACIO,
    title: "Física Teórica Experimental II",
    summary:
      "Fluidos, MHS, ondas, termodinâmica e óptica física, na ordem da Estácio.",
    modules: fte2Modules(anyLesson),
  }),
  course({
    slug: "estacio-fisica-teorica-experimental-3",
    area: "fisica",
    institution: ESTACIO,
    title: "Física Teórica Experimental III",
    summary:
      "Eletricidade, circuitos, magnetismo e ondas eletromagnéticas, na ordem da Estácio.",
    modules: fte3Modules(anyLesson),
  }),
];

const USP = "usp";

/** Matérias da USP, na divisão de aulas da USP, com o conteúdo que já existe. */
const uspCourses: Course[] = [
  course({
    slug: "usp-calculo-1",
    area: "calculo",
    institution: USP,
    title: "Cálculo 1",
    summary:
      "Limites, derivadas e aplicações, integrais e aplicações, Taylor e EDOs de 1ª ordem, na ordem da USP.",
    modules: calculo1UspModules(anyLesson),
  }),
  course({
    slug: "usp-calculo-2",
    area: "calculo",
    institution: USP,
    title: "Cálculo 2",
    summary:
      "Curvas e superfícies, funções de várias variáveis e polinômio de Taylor, na ordem da USP.",
    modules: calculo2UspModules(anyLesson),
  }),
  course({
    slug: "usp-calculo-3",
    area: "calculo",
    institution: USP,
    title: "Cálculo 3",
    summary:
      "Integrais duplas e triplas e integrais de linha e de superfície, na ordem da USP.",
    modules: calculo3UspModules(anyLesson),
  }),
  course({
    slug: "usp-calculo-4",
    area: "calculo",
    institution: USP,
    title: "Cálculo 4",
    summary:
      "EDOs, sequências e séries, séries de potência e série de Fourier, na ordem da USP.",
    modules: calculo4UspModules(anyLesson),
  }),
  course({
    slug: "usp-fisica-1",
    area: "fisica",
    institution: USP,
    title: "Física 1",
    summary:
      "Cinemática, leis de Newton, energia, sistemas de partículas, rotação e gravitação, na ordem da USP.",
    modules: fisica1UspModules(anyLesson),
  }),
  course({
    slug: "usp-fisica-2",
    area: "fisica",
    institution: USP,
    title: "Física 2",
    summary:
      "Energia, MHS, ondas e óptica física, na ordem da USP.",
    modules: fisica2UspModules(anyLesson),
  }),
  course({
    slug: "usp-fisica-3",
    area: "fisica",
    institution: USP,
    title: "Física 3",
    summary:
      "Eletricidade, circuitos, magnetismo e ondas eletromagnéticas, na ordem da USP.",
    modules: fisica3UspModules(uerjCourse("uerj-fisica-3"), anyLesson),
  }),
  course({
    slug: "usp-fisica-4",
    area: "fisica",
    institution: USP,
    title: "Física 4",
    summary:
      "Óptica, relatividade e física quântica, na ordem da USP.",
    modules: fisica4UspModules(anyLesson),
  }),
];

const UVA = "emec-165";

/** Matérias da Universidade Veiga de Almeida: mesma divisão de aulas da Estácio. */
const uvaCourses: Course[] = [
  course({
    slug: "uva-matematica-basica",
    area: "calculo",
    institution: UVA,
    title: "Matemática Básica",
    summary:
      "Frações, potências, razão e proporção, porcentagem, vetores, triângulos e funções, na ordem da UVA.",
    modules: matematicaBasicaModules(anyLesson),
  }),
  course({
    slug: "uva-pre-calculo",
    area: "calculo",
    institution: UVA,
    title: "Pré-Cálculo",
    summary:
      "Polinômios, trigonometria, equações, funções e inequações, na ordem da UVA.",
    modules: preCalculoModules(anyLesson),
  }),
  course({
    slug: "uva-limites-derivadas-e-integrais",
    area: "calculo",
    institution: UVA,
    title: "Limites, Derivadas e Integrais",
    summary:
      "Semana do Cálculo: limites, derivadas e integrais em 7 aulas, na ordem da UVA.",
    modules: limitesDerivadasIntegraisModules(anyLesson),
  }),
  course({
    slug: "uva-edo-e-transformada-de-laplace",
    area: "calculo",
    institution: UVA,
    title: "EDO e Transformada de Laplace",
    summary:
      "Semana do Cálculo: EDOs de 1ª e 2ª ordem e Transformada de Laplace, na ordem da UVA.",
    modules: edoELaplaceModules(anyLesson),
  }),
  course({
    slug: "uva-funcoes-vetoriais-varias-variaveis-e-integrais-multiplas",
    area: "calculo",
    institution: UVA,
    title: "Funções Vetoriais, de Várias Variáveis e Integrais Múltiplas",
    summary:
      "Semana do Cálculo: funções vetoriais, várias variáveis, integrais múltiplas e cálculo vetorial, na ordem da UVA.",
    modules: funcoesVetoriaisEIntegraisMultiplasModules(anyLesson),
  }),
  course({
    slug: "uva-bases-matematicas-para-engenharia",
    area: "calculo",
    institution: UVA,
    title: "Bases Matemáticas para Engenharia",
    summary:
      "Pré-Cálculo e limites, na ordem da UVA.",
    modules: basesMatematicasModules(anyLesson),
  }),
  course({
    slug: "uva-analise-das-variacoes",
    area: "calculo",
    institution: UVA,
    title: "Análise das Variações",
    summary:
      "Polinômios, trigonometria, equações e funções, na ordem da UVA.",
    modules: analiseDasVariacoesModules(anyLesson),
  }),
  course({
    slug: "uva-calculo-diferencial-e-integral-1",
    area: "calculo",
    institution: UVA,
    title: "Cálculo Diferencial e Integral I",
    summary:
      "Derivadas e aplicações, integrais e aplicações, na ordem da UVA.",
    modules: cdi1Modules(anyLesson),
  }),
  course({
    slug: "uva-calculo-diferencial-e-integral-2",
    area: "calculo",
    institution: UVA,
    title: "Cálculo Diferencial e Integral II",
    summary:
      "Curvas, várias variáveis, integrais duplas, triplas e de linha, na ordem da UVA.",
    modules: cdi2Modules(anyLesson),
  }),
  course({
    slug: "uva-calculo-diferencial-e-integral-3",
    area: "calculo",
    institution: UVA,
    title: "Cálculo Diferencial e Integral III",
    summary:
      "EDOs, Transformada de Laplace, séries e série de Fourier, na ordem da UVA.",
    modules: cdi3Modules(anyLesson),
  }),
  course({
    slug: "uva-cinematica-leis-de-newton-e-energia",
    area: "fisica",
    institution: UVA,
    title: "Cinemática, Leis de Newton e Energia",
    summary:
      "Semana do Cálculo: cinemática, leis de Newton e energia, na ordem da UVA.",
    modules: cinematicaNewtonEnergiaModules(anyLesson),
  }),
  course({
    slug: "uva-fluidos-e-termodinamica",
    area: "fisica",
    institution: UVA,
    title: "Fluidos e Termodinâmica",
    summary:
      "Semana do Cálculo: fluidos, temperatura, calor e termodinâmica, na ordem da UVA.",
    modules: fluidosETermodinamicaModules(anyLesson),
  }),
  course({
    slug: "uva-eletrostatica-circuitos-e-eletromagnetismo",
    area: "fisica",
    institution: UVA,
    title: "Eletrostática, Circuitos e Eletromagnetismo",
    summary:
      "Semana do Cálculo: eletrostática, circuitos e eletromagnetismo, na ordem da UVA.",
    modules: eletrostaticaCircuitosEletromagnetismoModules(anyLesson),
  }),
  course({
    slug: "uva-bases-fisicas-para-engenharia",
    area: "fisica",
    institution: UVA,
    title: "Bases Físicas para Engenharia",
    summary:
      "Grandezas, cinemática, Newton, energia, fluidos, calor, eletricidade e circuitos, na ordem da UVA.",
    modules: basesFisicasModules(anyLesson),
  }),
  course({
    slug: "uva-fisica-teorica-experimental-1",
    area: "fisica",
    institution: UVA,
    title: "Física Teórica Experimental I",
    summary:
      "Vetores, cinemática, leis de Newton, energia e sistemas de partículas, na ordem da UVA.",
    modules: fte1Modules(anyLesson),
  }),
  course({
    slug: "uva-fisica-teorica-experimental-2",
    area: "fisica",
    institution: UVA,
    title: "Física Teórica Experimental II",
    summary:
      "Fluidos, MHS, ondas, termodinâmica e óptica física, na ordem da UVA.",
    modules: fte2Modules(anyLesson),
  }),
  course({
    slug: "uva-fisica-teorica-experimental-3",
    area: "fisica",
    institution: UVA,
    title: "Física Teórica Experimental III",
    summary:
      "Eletricidade, circuitos, magnetismo e ondas eletromagnéticas, na ordem da UVA.",
    modules: fte3Modules(anyLesson),
  }),
];

const UNICAMP = "unicamp";

/** Matérias da Unicamp, na divisão de aulas da Unicamp, com o conteúdo que já existe. */
const unicampCourses: Course[] = [
  course({
    slug: "unicamp-calculo-1",
    area: "calculo",
    institution: UNICAMP,
    title: "Cálculo 1",
    summary:
      "Pré-Cálculo, limites, derivadas e aplicações, Taylor, integrais e aplicações, na ordem da Unicamp.",
    modules: calculo1UnicampModules(anyLesson),
  }),
  course({
    slug: "unicamp-calculo-2",
    area: "calculo",
    institution: UNICAMP,
    title: "Cálculo 2",
    summary:
      "Funções de várias variáveis, integrais duplas e triplas e integrais de linha e de superfície, na ordem da Unicamp.",
    modules: calculo2UnicampModules(anyLesson),
  }),
  course({
    slug: "unicamp-calculo-3",
    area: "calculo",
    institution: UNICAMP,
    title: "Cálculo 3",
    summary:
      "EDOs, Transformada de Laplace, séries, sistemas de EDO, série de Fourier e EDPs, na ordem da Unicamp.",
    modules: calculo3UnicampModules(anyLesson),
  }),
  course({
    slug: "unicamp-fisica-1",
    area: "fisica",
    institution: UNICAMP,
    title: "Física 1",
    summary:
      "Grandezas, cinemática, sistemas de partículas, energia, relatividade, leis de Newton e rotação, na ordem da Unicamp.",
    modules: fisica1UnicampModules(anyLesson),
  }),
  course({
    slug: "unicamp-fisica-2",
    area: "fisica",
    institution: UNICAMP,
    title: "Física 2",
    summary:
      "Gravitação, estática, fluidos, MHS, ondas e termodinâmica, na ordem da Unicamp.",
    modules: fisica2UnicampModules(anyLesson),
  }),
  course({
    slug: "unicamp-fisica-3",
    area: "fisica",
    institution: UNICAMP,
    title: "Física 3",
    summary:
      "Eletricidade, circuitos, magnetismo e ondas eletromagnéticas, na ordem da Unicamp.",
    modules: fisica3UnicampModules(ufrrjCourses.find((entry) => entry.slug === "ufrrj-fisica-3")!),
  }),
  course({
    slug: "unicamp-fisica-4",
    area: "fisica",
    institution: UNICAMP,
    title: "Física 4",
    summary:
      "Ondas eletromagnéticas, óptica física, relatividade e física quântica, na ordem da Unicamp.",
    modules: fisica4UnicampModules(anyLesson),
  }),
];

const UFMG = "emec-575";

const ufmgCourses: Course[] = [
  course({
    slug: "ufmg-calculo-1",
    area: "calculo",
    institution: UFMG,
    title: "Cálculo 1",
    summary:
      "Pré-Cálculo, limites, derivadas e aplicações, integrais e aplicações, na ordem da UFMG.",
    modules: calculo1UfmgModules(anyLesson),
  }),
  course({
    slug: "ufmg-calculo-2",
    area: "calculo",
    institution: UFMG,
    title: "Cálculo 2",
    summary:
      "Sequências e séries, séries de potência, curvas e superfícies e funções de várias variáveis, na ordem da UFMG.",
    modules: calculo2UfmgModules(anyLesson),
  }),
  course({
    slug: "ufmg-calculo-3",
    area: "calculo",
    institution: UFMG,
    title: "Cálculo 3",
    summary:
      "Integrais duplas e triplas, curvas, integrais de linha e integrais de superfície, na ordem da UFMG.",
    modules: calculo3UfmgModules(anyLesson),
  }),
  course({
    slug: "ufmg-equacoes-diferenciais",
    area: "calculo",
    institution: UFMG,
    title: "Equações Diferenciais",
    summary:
      "EDOs de 1ª e 2ª ordem, soluções por séries e Transformada de Laplace, na ordem da UFMG.",
    modules: equacoesDiferenciaisUfmgModules(anyLesson),
  }),
  course({
    slug: "ufmg-equacoes-diferenciais-b",
    area: "calculo",
    institution: UFMG,
    title: "Equações Diferenciais B",
    summary:
      "Série de Fourier, problema de valor de contorno e as EDPs do calor, da onda e de Laplace, na ordem da UFMG.",
    modules: equacoesDiferenciaisBUfmgModules(anyLesson),
  }),
  course({
    slug: "ufmg-calculo-de-varias-variaveis",
    area: "calculo",
    institution: UFMG,
    title: "Cálculo de Várias Variáveis",
    summary:
      "Sequências e séries, funções de várias variáveis e integrais duplas e triplas, na ordem da UFMG.",
    modules: calculoVariasVariaveisUfmgModules(anyLesson),
  }),
  course({
    slug: "ufmg-fundamentos-de-eletromagnetismo",
    area: "fisica",
    institution: UFMG,
    title: "Fundamentos de Eletromagnetismo",
    summary:
      "Eletricidade, circuitos elétricos, magnetismo e ondas eletromagnéticas, na ordem da UFMG.",
    modules: eletromagnetismoUfmgModules(anyLesson),
  }),
  course({
    slug: "ufmg-fundamentos-de-termodinamica",
    area: "fisica",
    institution: UFMG,
    title: "Fundamentos de Termodinâmica",
    summary:
      "Fluidos e termodinâmica, na ordem da UFMG.",
    modules: termodinamicaUfmgModules(anyLesson),
  }),
  course({
    slug: "ufmg-fundamentos-de-optica",
    area: "fisica",
    institution: UFMG,
    title: "Fundamentos de Óptica",
    summary:
      "MHS, ondas, ondas eletromagnéticas e óptica física, na ordem da UFMG.",
    modules: opticaUfmgModules(anyLesson),
  }),
  course({
    slug: "ufmg-introducao-a-fisica-quantica",
    area: "fisica",
    institution: UFMG,
    title: "Introdução à Física Quântica",
    summary:
      "Fótons, corpo negro, átomo de Bohr, dualidade onda-partícula e equação de Schrödinger, na ordem da UFMG.",
    modules: quanticaUfmgModules(anyLesson),
  }),
  course({
    slug: "ufmg-fundamentos-de-mecanica",
    area: "fisica",
    institution: UFMG,
    title: "Fundamentos de Mecânica",
    summary:
      "Cinemática, leis de Newton, energia, sistemas de partículas, rotação e gravitação, na ordem da UFMG.",
    modules: mecanicaUfmgModules(anyLesson),
  }),
  course({
    slug: "ufmg-fundamentos-de-oscilacoes-e-ondas",
    area: "fisica",
    institution: UFMG,
    title: "Fundamentos de Oscilações e Ondas",
    summary:
      "MHS, ondas, ondas eletromagnéticas, óptica geométrica e óptica física, na ordem da UFMG.",
    modules: oscilacoesEOndasUfmgModules(anyLesson, { espelhos: espelhosELentes, refracao: refracaoEmSuperficiesEsfericas }),
  }),
];

const CEFET_MG = "emec-594";

const cefetMgCourses: Course[] = [
  course({
    slug: "cefet-mg-calculo-1",
    area: "calculo",
    institution: CEFET_MG,
    title: "Cálculo I",
    summary:
      "Pré-Cálculo, limites, derivadas e aplicações, Taylor, integrais e aplicações, na ordem do CEFET/MG.",
    modules: calculo1CefetMgModules(anyLesson, aproximacaoDeFuncoes),
  }),
  course({
    slug: "cefet-mg-calculo-2a",
    area: "calculo",
    institution: CEFET_MG,
    title: "Cálculo IIA",
    summary:
      "Várias variáveis, integrais duplas, triplas, de linha e de superfície, séries e séries de potência, na ordem do CEFET/MG.",
    modules: calculo2aCefetMgModules(anyLesson),
  }),
  course({
    slug: "cefet-mg-calculo-2b",
    area: "calculo",
    institution: CEFET_MG,
    title: "Cálculo IIB",
    summary:
      "Funções de várias variáveis, integrais de linha, séries e séries de potência, na ordem do CEFET/MG.",
    modules: calculo2bCefetMgModules(anyLesson),
  }),
  course({
    slug: "cefet-mg-calculo-3",
    area: "calculo",
    institution: CEFET_MG,
    title: "Cálculo III",
    summary:
      "EDOs de 1ª e 2ª ordem, sistemas de EDO e Transformada de Laplace, na ordem do CEFET/MG.",
    modules: calculo3CefetMgModules(anyLesson),
  }),
  course({
    slug: "cefet-mg-calculo-4",
    area: "calculo",
    institution: CEFET_MG,
    title: "Cálculo IV",
    summary:
      "Sequências e séries, séries de potência, série de Fourier e EDPs, na ordem do CEFET/MG.",
    modules: calculo4CefetMgModules(anyLesson),
  }),
  course({
    slug: "cefet-mg-equacoes-diferenciais",
    area: "calculo",
    institution: CEFET_MG,
    title: "Equações Diferenciais",
    summary:
      "EDOs, soluções por séries, Laplace, sistemas de EDO, Fourier e EDPs, na ordem do CEFET/MG.",
    modules: equacoesDiferenciaisCefetMgModules(anyLesson),
  }),
  course({
    slug: "cefet-mg-fisica-1",
    area: "fisica",
    institution: CEFET_MG,
    title: "Física I",
    summary:
      "Cinemática, leis de Newton, energia, sistemas de partículas, rotação e gravitação, na ordem do CEFET/MG.",
    modules: fisica1CefetMgModules(anyLesson),
  }),
  course({
    slug: "cefet-mg-fisica-2",
    area: "fisica",
    institution: CEFET_MG,
    title: "Física II",
    summary:
      "Eletricidade, circuitos elétricos e magnetismo, na ordem do CEFET/MG.",
    modules: fisica2CefetMgModules(anyLesson),
  }),
  course({
    slug: "cefet-mg-fisica-3",
    area: "fisica",
    institution: CEFET_MG,
    title: "Física III",
    summary:
      "MHS, ondas, fluidos, termodinâmica, ondas eletromagnéticas e fenômenos da luz, na ordem do CEFET/MG.",
    modules: fisica3CefetMgModules(anyLesson),
  }),
];

const UFSCAR = "emec-7";

const ufscarExtras: UfscarExtras = { aproximacaoDeFuncoes, taylorTresVariaveis, fourierTopicosAvancados };

const ufscarCourses: Course[] = [
  course({
    slug: "ufscar-calculo-1",
    area: "calculo",
    institution: UFSCAR,
    title: "Cálculo 1",
    summary:
      "Pré-Cálculo, limites, derivadas e aplicações, integrais e aplicações, na ordem da UFSCar.",
    modules: calculo1UfscarModules(anyLesson, ufscarExtras),
  }),
  course({
    slug: "ufscar-calculo-2",
    area: "calculo",
    institution: UFSCAR,
    title: "Cálculo 2",
    summary:
      "Curvas e superfícies, funções de várias variáveis, funções vetoriais e polinômio de Taylor, na ordem da UFSCar.",
    modules: calculo2UfscarModules(anyLesson, ufscarExtras),
  }),
  course({
    slug: "ufscar-calculo-3",
    area: "calculo",
    institution: UFSCAR,
    title: "Cálculo 3",
    summary:
      "Integrais duplas, triplas, de linha e de superfície, na ordem da UFSCar.",
    modules: calculo3UfscarModules(anyLesson),
  }),
  course({
    slug: "ufscar-equacoes-diferenciais-ordinarias",
    area: "calculo",
    institution: UFSCAR,
    title: "Equações Diferenciais Ordinárias",
    summary:
      "EDOs de 1ª e 2ª ordem, sistemas de EDO e Transformada de Laplace, na ordem da UFSCar.",
    modules: edoUfscarModules(anyLesson),
  }),
  course({
    slug: "ufscar-series-e-equacoes-diferenciais",
    area: "calculo",
    institution: UFSCAR,
    title: "Séries e Equações Diferenciais",
    summary:
      "EDOs de 1ª e 2ª ordem, séries, séries de potência e série de Fourier, na ordem da UFSCar.",
    modules: seriesEEdUfscarModules(anyLesson, ufscarExtras),
  }),
  course({
    slug: "ufscar-fisica-1",
    area: "fisica",
    institution: UFSCAR,
    title: "Física 1",
    summary:
      "Cinemática, leis de Newton, movimento circular, energia, sistemas de partículas e rotação, na ordem da UFSCar.",
    modules: fisica1UfscarModules(anyLesson),
  }),
  course({
    slug: "ufscar-fisica-2",
    area: "fisica",
    institution: UFSCAR,
    title: "Física 2",
    summary:
      "Temperatura, calor, gases ideais e as leis da termodinâmica, na ordem da UFSCar.",
    modules: fisica2UfscarModules(anyLesson),
  }),
  course({
    slug: "ufscar-fisica-3",
    area: "fisica",
    institution: UFSCAR,
    title: "Física 3",
    summary:
      "Eletricidade, circuitos elétricos e magnetismo, na ordem da UFSCar.",
    modules: fisica3UfscarModules(anyLesson),
  }),
];

const UFABC = "emec-4925";

const ufabcCourses: Course[] = [
  course({
    slug: "ufabc-bases-matematicas",
    area: "calculo",
    institution: UFABC,
    title: "Bases Matemáticas",
    summary:
      "Lógica, conjuntos, polinômios, equações, funções, inequações e limites, na ordem da UFABC.",
    modules: basesMatematicasUfabcModules(anyLesson),
  }),
  course({
    slug: "ufabc-funcoes-de-uma-variavel",
    area: "calculo",
    institution: UFABC,
    title: "Funções de uma Variável",
    summary:
      "Derivadas e aplicações, polinômio de Taylor, integrais e aplicações, na ordem da UFABC.",
    modules: funcoesDeUmaVariavelUfabcModules(anyLesson, aproximacaoDeFuncoes),
  }),
  course({
    slug: "ufabc-funcoes-de-varias-variaveis",
    area: "calculo",
    institution: UFABC,
    title: "Funções de Várias Variáveis",
    summary:
      "Curvas e superfícies, funções de várias variáveis e integrais duplas e triplas, na ordem da UFABC.",
    modules: funcoesDeVariasVariaveisUfabcModules(anyLesson),
  }),
  course({
    slug: "ufabc-introducao-as-equacoes-diferenciais-ordinarias",
    area: "calculo",
    institution: UFABC,
    title: "Introdução às Equações Diferenciais Ordinárias",
    summary:
      "EDOs de 1ª e 2ª ordem e sistemas de EDO, na ordem da UFABC.",
    modules: introducaoEdoUfabcModules(anyLesson),
  }),
  course({
    slug: "ufabc-fenomenos-mecanicos",
    area: "fisica",
    institution: UFABC,
    title: "Fenômenos Mecânicos",
    summary:
      "Grandezas físicas, cinemática, leis de Newton, energia, sistemas de partículas e rotação, na ordem da UFABC.",
    modules: fenomenosMecanicosUfabcModules(anyLesson),
  }),
  course({
    slug: "ufabc-fenomenos-termicos",
    area: "fisica",
    institution: UFABC,
    title: "Fenômenos Térmicos",
    summary:
      "Fluidos e termodinâmica, na ordem da UFABC.",
    modules: fenomenosTermicosUfabcModules(anyLesson),
  }),
  course({
    slug: "ufabc-fenomenos-eletromagneticos",
    area: "fisica",
    institution: UFABC,
    title: "Fenômenos Eletromagnéticos",
    summary:
      "Eletricidade, circuitos elétricos, magnetismo e ondas eletromagnéticas, na ordem da UFABC.",
    modules: fenomenosEletromagneticosUfabcModules(anyLesson),
  }),
  course({
    slug: "ufabc-fisica-quantica",
    area: "fisica",
    institution: UFABC,
    title: "Física Quântica",
    summary:
      "Fótons, corpo negro, átomo de Bohr, dualidade onda-partícula, Schrödinger e átomo de hidrogênio, na ordem da UFABC.",
    modules: fisicaQuanticaUfabcModules(anyLesson),
  }),
];

const UFPR = "emec-571";

const ufprExtras: UfprExtras = { aproximacaoDeFuncoes, fourierTopicosAvancados };

const ufprCourses: Course[] = [
  course({
    slug: "ufpr-calculo-1",
    area: "calculo",
    institution: UFPR,
    title: "Cálculo I",
    summary:
      "Pré-Cálculo, limites, derivadas e aplicações, integrais e aplicações, na ordem da UFPR.",
    modules: calculo1UfprModules(anyLesson, ufprExtras),
  }),
  course({
    slug: "ufpr-calculo-2",
    area: "calculo",
    institution: UFPR,
    title: "Cálculo II",
    summary:
      "Funções vetoriais, várias variáveis e integrais duplas, triplas, de linha e de superfície, na ordem da UFPR.",
    modules: calculo2UfprModules(anyLesson),
  }),
  course({
    slug: "ufpr-calculo-3",
    area: "calculo",
    institution: UFPR,
    title: "Cálculo III",
    summary:
      "Séries, séries de potência, EDOs de 1ª e 2ª ordem e Transformada de Laplace, na ordem da UFPR.",
    modules: calculo3UfprModules(anyLesson),
  }),
  course({
    slug: "ufpr-calculo-4",
    area: "calculo",
    institution: UFPR,
    title: "Cálculo IV",
    summary:
      "Série de Fourier, problema de valor de contorno e EDPs, na ordem da UFPR.",
    modules: calculo4UfprModules(anyLesson, ufprExtras),
  }),
  course({
    slug: "ufpr-calculo-diferencial-e-integral-1",
    area: "calculo",
    institution: UFPR,
    title: "Cálculo Diferencial e Integral I",
    summary:
      "Pré-Cálculo, limites, derivadas e aplicações, integrais, soma de Riemann e aplicações, na ordem da UFPR.",
    modules: cdi1UfprModules(anyLesson, ufprExtras),
  }),
  course({
    slug: "ufpr-calculo-diferencial-e-integral-2",
    area: "calculo",
    institution: UFPR,
    title: "Cálculo Diferencial e Integral II",
    summary:
      "Várias variáveis, integrais duplas e triplas, funções vetoriais, EDOs e sistemas de EDO, na ordem da UFPR.",
    modules: cdi2UfprModules(anyLesson),
  }),
  course({
    slug: "ufpr-calculo-diferencial-e-integral-3",
    area: "calculo",
    institution: UFPR,
    title: "Cálculo Diferencial e Integral III",
    summary:
      "Soluções por séries, Transformada de Laplace, série de Fourier e EDPs, na ordem da UFPR.",
    modules: cdi3UfprModules(anyLesson, ufprExtras),
  }),
  course({
    slug: "ufpr-fisica-1",
    area: "fisica",
    institution: UFPR,
    title: "Física I",
    summary:
      "Grandezas físicas, cinemática, leis de Newton, energia, sistemas de partículas e rotação, na ordem da UFPR.",
    modules: fisica1UfprModules(anyLesson),
  }),
  course({
    slug: "ufpr-fisica-2",
    area: "fisica",
    institution: UFPR,
    title: "Física II",
    summary:
      "Gravitação, fluidos, MHS, ondas e termodinâmica, na ordem da UFPR.",
    modules: fisica2UfprModules(anyLesson),
  }),
  course({
    slug: "ufpr-fisica-3",
    area: "fisica",
    institution: UFPR,
    title: "Física III",
    summary:
      "Eletricidade, circuitos elétricos, magnetismo e ondas eletromagnéticas, na ordem da UFPR.",
    modules: fisica3UfprModules(anyLesson),
  }),
];

const UFES = "emec-573";

const ufesCourses: Course[] = [
  course({
    slug: "ufes-calculo-1",
    area: "calculo",
    institution: UFES,
    title: "Cálculo 1",
    summary:
      "Pré-Cálculo, limites, derivadas e aplicações, integrais e aplicações, na ordem da UFES.",
    modules: calculo1UfesModules(anyLesson, aproximacaoDeFuncoes),
  }),
  course({
    slug: "ufes-calculo-2",
    area: "calculo",
    institution: UFES,
    title: "Cálculo 2",
    summary:
      "Integrais, curvas e superfícies, várias variáveis e integrais duplas, triplas, de linha e de superfície, na ordem da UFES.",
    modules: calculo2UfesModules(anyLesson),
  }),
  course({
    slug: "ufes-calculo-3a",
    area: "calculo",
    institution: UFES,
    title: "Cálculo IIIA",
    summary:
      "Integrais de linha e de superfície, EDOs, sistemas, Laplace, séries e série de Fourier, na ordem da UFES.",
    modules: calculo3aUfesModules(anyLesson),
  }),
  course({
    slug: "ufes-calculo-3b",
    area: "calculo",
    institution: UFES,
    title: "Cálculo IIIB",
    summary:
      "EDOs, Laplace, sistemas de EDO, séries, séries de potência e série de Fourier, na ordem da UFES.",
    modules: calculo3bUfesModules(anyLesson),
  }),
  course({
    slug: "ufes-fisica-1",
    area: "fisica",
    institution: UFES,
    title: "Física I",
    summary:
      "Grandezas físicas, cinemática, leis de Newton, energia, sistemas de partículas e rotação, na ordem da UFES.",
    modules: fisica1UfesModules(anyLesson),
  }),
  course({
    slug: "ufes-fisica-2",
    area: "fisica",
    institution: UFES,
    title: "Física II",
    summary:
      "Gravitação, fluidos, MHS, ondas e termodinâmica, na ordem da UFES.",
    modules: fisica2UfesModules(anyLesson),
  }),
  course({
    slug: "ufes-fisica-3",
    area: "fisica",
    institution: UFES,
    title: "Física III",
    summary:
      "Eletricidade, circuitos elétricos, magnetismo e ondas eletromagnéticas, na ordem da UFES.",
    modules: fisica3UfesModules(anyLesson),
  }),
  course({
    slug: "ufes-introducao-a-mecanica-classica",
    area: "fisica",
    institution: UFES,
    title: "Introdução à Mecânica Clássica",
    summary:
      "Cinemática, leis de Newton, energia, sistemas de partículas, rotação, gravitação e MHS, na ordem da UFES.",
    modules: mecanicaClassicaUfesModules(anyLesson),
  }),
];

const UFOP = "emec-6";

const ufopCourses: Course[] = [
  course({
    slug: "ufop-calculo-diferencial-e-integral-1",
    area: "calculo",
    institution: UFOP,
    title: "Cálculo Diferencial e Integral 1",
    summary:
      "Pré-Cálculo, limites, derivadas e aplicações e introdução à integral, na ordem da UFOP.",
    modules: cdi1UfopModules(anyLesson, aproximacaoDeFuncoes),
  }),
  course({
    slug: "ufop-calculo-diferencial-e-integral-2",
    area: "calculo",
    institution: UFOP,
    title: "Cálculo Diferencial e Integral 2",
    summary:
      "Integrais e aplicações, funções de várias variáveis, séries e séries de potência, na ordem da UFOP.",
    modules: cdi2UfopModules(anyLesson),
  }),
  course({
    slug: "ufop-calculo-diferencial-e-integral-3",
    area: "calculo",
    institution: UFOP,
    title: "Cálculo Diferencial e Integral 3",
    summary:
      "Funções vetoriais e integrais duplas, triplas, de linha e de superfície, na ordem da UFOP.",
    modules: cdi3UfopModules(anyLesson),
  }),
  course({
    slug: "ufop-introducao-as-equacoes-diferenciais-ordinarias",
    area: "calculo",
    institution: UFOP,
    title: "Introdução às Equações Diferenciais Ordinárias",
    summary:
      "EDOs de 1ª e 2ª ordem, sistemas de EDO, Transformada de Laplace e soluções por séries, na ordem da UFOP.",
    modules: introducaoEdoUfopModules(anyLesson),
  }),
  course({
    slug: "ufop-fisica-1",
    area: "fisica",
    institution: UFOP,
    title: "Física 1",
    summary:
      "Grandezas físicas, cinemática, leis de Newton, energia, sistemas de partículas e rotação, na ordem da UFOP.",
    modules: fisica1UfopModules(anyLesson),
  }),
  course({
    slug: "ufop-fisica-2",
    area: "fisica",
    institution: UFOP,
    title: "Física 2",
    summary:
      "Eletricidade, circuitos elétricos, magnetismo e ondas eletromagnéticas, na ordem da UFOP.",
    modules: fisica2UfopModules(anyLesson),
  }),
  course({
    slug: "ufop-fisica-3",
    area: "fisica",
    institution: UFOP,
    title: "Física 3",
    summary:
      "Estática, gravitação, fluidos, termodinâmica, MHS e ondas, na ordem da UFOP.",
    modules: fisica3UfopModules(anyLesson, equilibrioEmCorpos2D3D),
  }),
];

const UNESP = "emec-56";

const unespExtras: UnespExtras = { aproximacaoDeFuncoes, taylorTresVariaveis };

const unespCourses: Course[] = [
  course({
    slug: "unesp-calculo-diferencial-e-integral-1",
    area: "calculo",
    institution: UNESP,
    title: "Cálculo Diferencial e Integral I",
    summary:
      "Funções, limites, derivadas e aplicações de derivadas, na ordem da UNESP.",
    modules: cdi1UnespModules(anyLesson),
  }),
  course({
    slug: "unesp-calculo-diferencial-e-integral-2",
    area: "calculo",
    institution: UNESP,
    title: "Cálculo Diferencial e Integral II",
    summary:
      "Aplicações de derivadas, primitivas, integrais e aplicações e parametrização de curvas, na ordem da UNESP.",
    modules: cdi2UnespModules(anyLesson, unespExtras),
  }),
  course({
    slug: "unesp-calculo-diferencial-e-integral-3",
    area: "calculo",
    institution: UNESP,
    title: "Cálculo Diferencial e Integral III",
    summary:
      "Funções de várias variáveis e polinômio de Taylor de duas e três variáveis, na ordem da UNESP.",
    modules: cdi3UnespModules(anyLesson, unespExtras),
  }),
  course({
    slug: "unesp-calculo-diferencial-e-integral-4",
    area: "calculo",
    institution: UNESP,
    title: "Cálculo Diferencial e Integral IV",
    summary:
      "Integrais duplas e triplas, funções vetoriais e integrais de linha e de superfície, na ordem da UNESP.",
    modules: cdi4UnespModules(anyLesson),
  }),
  course({
    slug: "unesp-fisica-1",
    area: "fisica",
    institution: UNESP,
    title: "Física I",
    summary:
      "Grandezas físicas, cinemática, leis de Newton, energia e sistemas de partículas, na ordem da UNESP.",
    modules: fisica1UnespModules(anyLesson),
  }),
  course({
    slug: "unesp-fisica-2",
    area: "fisica",
    institution: UNESP,
    title: "Física II",
    summary:
      "Movimento circular, rotação, MHS, fluidos e termodinâmica, na ordem da UNESP.",
    modules: fisica2UnespModules(anyLesson),
  }),
  course({
    slug: "unesp-fisica-3",
    area: "fisica",
    institution: UNESP,
    title: "Física III",
    summary:
      "Eletricidade, circuitos, magnetismo, ondas eletromagnéticas e óptica geométrica e física, na ordem da UNESP.",
    modules: fisica3UnespModules(anyLesson, { espelhos: espelhosELentes, refracao: refracaoEmSuperficiesEsfericas }),
  }),
];

const UFAM = "emec-4";

const ufamCourses: Course[] = [
  course({
    slug: "ufam-calculo-1",
    area: "calculo",
    institution: UFAM,
    title: "Cálculo 1",
    summary:
      "Pré-Cálculo, limites, derivadas e aplicações, integrais e aplicações, na ordem da UFAM.",
    modules: calculo1UfamModules(anyLesson, aproximacaoDeFuncoes),
  }),
  course({
    slug: "ufam-calculo-2",
    area: "calculo",
    institution: UFAM,
    title: "Cálculo 2",
    summary:
      "Várias variáveis, curvas e superfícies, funções vetoriais e integrais de superfície e de linha, na ordem da UFAM.",
    modules: calculo2UfamModules(anyLesson),
  }),
  course({
    slug: "ufam-equacoes-diferenciais-ordinarias",
    area: "calculo",
    institution: UFAM,
    title: "Equações Diferenciais Ordinárias",
    summary:
      "EDOs de 1ª e 2ª ordem, integrais, séries, séries de potência, Laplace e sistemas de EDO, na ordem da UFAM.",
    modules: edoUfamModules(anyLesson),
  }),
  course({
    slug: "ufam-fisica-geral-1",
    area: "fisica",
    institution: UFAM,
    title: "Física Geral I",
    summary:
      "Grandezas físicas, cinemática, leis de Newton, energia, sistemas de partículas, estática e rotação, na ordem da UFAM.",
    modules: fisicaGeral1UfamModules(anyLesson, equilibrioEmCorpos2D3D),
  }),
  course({
    slug: "ufam-fisica-geral-2",
    area: "fisica",
    institution: UFAM,
    title: "Física Geral II",
    summary:
      "Fluidos, MHS, ondas e termodinâmica, na ordem da UFAM.",
    modules: fisicaGeral2UfamModules(anyLesson),
  }),
];

const UFPB = "emec-579";

const ufpbCourses: Course[] = [
  course({
    slug: "ufpb-series-e-equacoes-diferenciais-ordinarias",
    area: "calculo",
    institution: UFPB,
    title: "Séries e Equações Diferenciais Ordinárias",
    summary:
      "Sequências e séries, séries de potência, série de Fourier e EDOs de 1ª e 2ª ordem, na ordem da UFPB.",
    modules: seriesEdoUfpbModules(anyLesson),
  }),
  course({
    slug: "ufpb-calculo-diferencial-e-integral-1",
    area: "calculo",
    institution: UFPB,
    title: "Cálculo Diferencial e Integral I",
    summary:
      "Pré-Cálculo, limites, derivadas e aplicações de derivadas, na ordem da UFPB.",
    modules: cdi1UfpbModules(anyLesson),
  }),
  course({
    slug: "ufpb-calculo-diferencial-e-integral-2",
    area: "calculo",
    institution: UFPB,
    title: "Cálculo Diferencial e Integral II",
    summary:
      "Integrais e aplicações, funções de várias variáveis, funções vetoriais e polinômio de Taylor, na ordem da UFPB.",
    modules: cdi2UfpbModules(anyLesson, taylorTresVariaveis),
  }),
  course({
    slug: "ufpb-calculo-diferencial-e-integral-3",
    area: "calculo",
    institution: UFPB,
    title: "Cálculo Diferencial e Integral III",
    summary:
      "Integrais duplas, triplas, de linha e de superfície, na ordem da UFPB.",
    modules: cdi3UfpbModules(anyLesson),
  }),
  course({
    slug: "ufpb-fisica-geral-1",
    area: "fisica",
    institution: UFPB,
    title: "Física Geral I",
    summary:
      "Vetores, cinemática, leis de Newton, energia, sistemas de partículas e rotação, na ordem da UFPB.",
    modules: fisicaGeral1UfpbModules(anyLesson),
  }),
  course({
    slug: "ufpb-fisica-geral-2",
    area: "fisica",
    institution: UFPB,
    title: "Física Geral II",
    summary:
      "Gravitação, estática, MHS, ondas, fluidos e termodinâmica, na ordem da UFPB.",
    modules: fisicaGeral2UfpbModules(anyLesson, equilibrioEmCorpos2D3D),
  }),
  course({
    slug: "ufpb-fisica-geral-3",
    area: "fisica",
    institution: UFPB,
    title: "Física Geral III",
    summary:
      "Eletricidade, circuitos elétricos e magnetismo, na ordem da UFPB.",
    modules: fisicaGeral3UfpbModules(anyLesson),
  }),
];

const UFPI = "emec-5";

const ufpiCourses: Course[] = [
  course({
    slug: "ufpi-calculo-1",
    area: "calculo",
    institution: UFPI,
    title: "Cálculo I",
    summary:
      "Pré-Cálculo, limites, derivadas e aplicações, integrais e aplicações, na ordem da UFPI.",
    modules: calculo1UfpiModules(anyLesson),
  }),
  course({
    slug: "ufpi-calculo-2",
    area: "calculo",
    institution: UFPI,
    title: "Cálculo II",
    summary:
      "Curvas, funções de várias variáveis e integrais duplas, triplas, de linha e de superfície, na ordem da UFPI.",
    modules: calculo2UfpiModules(anyLesson),
  }),
  course({
    slug: "ufpi-calculo-3",
    area: "calculo",
    institution: UFPI,
    title: "Cálculo III",
    summary:
      "Sequências e séries, séries de potência e série de Fourier, na ordem da UFPI.",
    modules: calculo3UfpiModules(anyLesson),
  }),
  course({
    slug: "ufpi-equacoes-diferenciais-ordinarias",
    area: "calculo",
    institution: UFPI,
    title: "Equações Diferenciais Ordinárias",
    summary:
      "EDOs de 1ª e 2ª ordem, sistemas de EDO, Transformada de Laplace e soluções por séries, na ordem da UFPI.",
    modules: edoUfpiModules(anyLesson),
  }),
  course({
    slug: "ufpi-fisica-1",
    area: "fisica",
    institution: UFPI,
    title: "Física I",
    summary:
      "Grandezas físicas, leis de Newton, energia, sistemas de partículas, rotação, gravitação e fluidos, na ordem da UFPI.",
    modules: fisica1UfpiModules(anyLesson),
  }),
  course({
    slug: "ufpi-fisica-2",
    area: "fisica",
    institution: UFPI,
    title: "Física II",
    summary:
      "MHS, ondas e termodinâmica, na ordem da UFPI.",
    modules: fisica2UfpiModules(anyLesson),
  }),
  course({
    slug: "ufpi-fisica-3",
    area: "fisica",
    institution: UFPI,
    title: "Física III",
    summary:
      "Eletricidade, circuitos elétricos e magnetismo, na ordem da UFPI.",
    modules: fisica3UfpiModules(anyLesson),
  }),
];

const UFG = "emec-584";

const ufgCourses: Course[] = [
  course({
    slug: "ufg-calculo-1a",
    area: "calculo",
    institution: UFG,
    title: "Cálculo 1A",
    summary:
      "Pré-Cálculo, limites, derivadas e aplicações, séries de potência, integrais e aplicações, na ordem da UFG.",
    modules: calculo1aUfgModules(anyLesson),
  }),
  course({
    slug: "ufg-calculo-2a",
    area: "calculo",
    institution: UFG,
    title: "Cálculo 2A",
    summary:
      "Séries, séries de potência, curvas e superfícies, várias variáveis e integrais duplas e triplas, na ordem da UFG.",
    modules: calculo2aUfgModules(anyLesson),
  }),
  course({
    slug: "ufg-calculo-2b",
    area: "calculo",
    institution: UFG,
    title: "Cálculo 2B",
    summary:
      "Integrais, soma de Riemann, cálculo de áreas e limites, na ordem da UFG.",
    modules: calculo2bUfgModules(anyLesson),
  }),
  course({
    slug: "ufg-calculo-3a",
    area: "calculo",
    institution: UFG,
    title: "Cálculo 3A",
    summary:
      "Integrais de linha e de superfície e sequências e séries, na ordem da UFG.",
    modules: calculo3aUfgModules(anyLesson),
  }),
  course({
    slug: "ufg-equacoes-diferenciais",
    area: "calculo",
    institution: UFG,
    title: "Equações Diferenciais",
    summary:
      "EDOs de 1ª e 2ª ordem, sistemas de EDO, soluções por séries e Transformada de Laplace, na ordem da UFG.",
    modules: edoUfgModules(anyLesson),
  }),
  course({
    slug: "ufg-fisica-1",
    area: "fisica",
    institution: UFG,
    title: "Física 1",
    summary:
      "Grandezas físicas, cinemática, leis de Newton, energia, sistemas de partículas e rotação, na ordem da UFG.",
    modules: fisica1UfgModules(anyLesson),
  }),
  course({
    slug: "ufg-fisica-2",
    area: "fisica",
    institution: UFG,
    title: "Física 2",
    summary:
      "Estática, gravitação, MHS, fluidos, ondas e termodinâmica, na ordem da UFG.",
    modules: fisica2UfgModules(anyLesson, equilibrioEmCorpos2D3D),
  }),
  course({
    slug: "ufg-fisica-3",
    area: "fisica",
    institution: UFG,
    title: "Física 3",
    summary:
      "Eletricidade, circuitos elétricos e magnetismo, na ordem da UFG.",
    modules: fisica3UfgModules(anyLesson),
  }),
];

const UNB = "emec-2";

const unbCourses: Course[] = [
  course({
    slug: "unb-calculo-1",
    area: "calculo",
    institution: UNB,
    title: "Cálculo 1",
    summary:
      "Funções, limites, derivadas e aplicações, integrais e aplicações, na ordem da UnB.",
    modules: calculo1UnbModules(anyLesson, aproximacaoDeFuncoes),
  }),
  course({
    slug: "unb-calculo-2",
    area: "calculo",
    institution: UNB,
    title: "Cálculo 2",
    summary:
      "Séries, séries de potência, EDOs de 1ª e 2ª ordem, Laplace e sistemas de EDO, na ordem da UnB.",
    modules: calculo2UnbModules(anyLesson),
  }),
  course({
    slug: "unb-calculo-3",
    area: "calculo",
    institution: UNB,
    title: "Cálculo 3",
    summary:
      "Várias variáveis, funções vetoriais e integrais duplas, triplas, de linha e de superfície, na ordem da UnB.",
    modules: calculo3UnbModules(anyLesson),
  }),
  course({
    slug: "unb-fisica-1",
    area: "fisica",
    institution: UNB,
    title: "Física 1",
    summary:
      "Grandezas físicas, cinemática, leis de Newton, energia, sistemas de partículas, rotação e estática, na ordem da UnB.",
    modules: fisica1UnbModules(anyLesson, equilibrioEmCorpos2D3D),
  }),
  course({
    slug: "unb-fisica-2",
    area: "fisica",
    institution: UNB,
    title: "Física 2",
    summary:
      "Rotação, MHS, gravitação, fluidos, ondas e termodinâmica, na ordem da UnB.",
    modules: fisica2UnbModules(anyLesson),
  }),
  course({
    slug: "unb-fisica-3",
    area: "fisica",
    institution: UNB,
    title: "Física 3",
    summary:
      "Eletricidade, circuitos elétricos, magnetismo e ondas eletromagnéticas, na ordem da UnB.",
    modules: fisica3UnbModules(anyLesson),
  }),
];

const UFAL = "emec-577";

const ufalCourses: Course[] = [
  course({
    slug: "ufal-calculo-1",
    area: "calculo",
    institution: UFAL,
    title: "Cálculo I",
    summary:
      "Pré-Cálculo, limites, derivadas e aplicações e introdução à integral, na ordem da Ufal.",
    modules: calculo1UfalModules(anyLesson, aproximacaoDeFuncoes),
  }),
  course({
    slug: "ufal-calculo-2",
    area: "calculo",
    institution: UFAL,
    title: "Cálculo II",
    summary:
      "Integrais e aplicações, sequências e séries e séries de potência, na ordem da Ufal.",
    modules: calculo2UfalModules(anyLesson),
  }),
  course({
    slug: "ufal-calculo-3",
    area: "calculo",
    institution: UFAL,
    title: "Cálculo III",
    summary:
      "Curvas e superfícies e funções de várias variáveis, na ordem da Ufal.",
    modules: calculo3UfalModules(anyLesson),
  }),
  course({
    slug: "ufal-calculo-4",
    area: "calculo",
    institution: UFAL,
    title: "Cálculo IV",
    summary:
      "Integrais duplas, triplas, de linha e de superfície e EDOs de 1ª e 2ª ordem, na ordem da Ufal.",
    modules: calculo4UfalModules(anyLesson),
  }),
  course({
    slug: "ufal-fisica-1",
    area: "fisica",
    institution: UFAL,
    title: "Física I",
    summary:
      "Grandezas físicas, cinemática, leis de Newton, energia, sistemas de partículas e rotação, na ordem da Ufal.",
    modules: fisica1UfalModules(anyLesson),
  }),
  course({
    slug: "ufal-fisica-2",
    area: "fisica",
    institution: UFAL,
    title: "Física II",
    summary:
      "Gravitação, MHS, ondas, fluidos e termodinâmica, na ordem da Ufal.",
    modules: fisica2UfalModules(anyLesson),
  }),
  course({
    slug: "ufal-fisica-3",
    area: "fisica",
    institution: UFAL,
    title: "Física III",
    summary:
      "Eletricidade e circuitos elétricos, na ordem da Ufal.",
    modules: fisica3UfalModules(anyLesson),
  }),
];

const UFV = "emec-8";

const ufvExtras: UfvExtras = {
  equilibrio2D3D: equilibrioEmCorpos2D3D,
  espelhos: espelhosELentes,
  refracao: refracaoEmSuperficiesEsfericas,
};

const ufvCourses: Course[] = [
  course({
    slug: "ufv-calculo-1",
    area: "calculo",
    institution: UFV,
    title: "Cálculo 1",
    summary:
      "Pré-Cálculo, limites, derivadas e aplicações, integrais e cálculo de áreas, na ordem da UFV.",
    modules: calculo1UfvModules(anyLesson),
  }),
  course({
    slug: "ufv-calculo-2",
    area: "calculo",
    institution: UFV,
    title: "Cálculo 2",
    summary:
      "Aplicações de derivadas, integrais, séries, séries de potência, EDOs e Transformada de Laplace, na ordem da UFV.",
    modules: calculo2UfvModules(anyLesson, aproximacaoDeFuncoes),
  }),
  course({
    slug: "ufv-calculo-3",
    area: "calculo",
    institution: UFV,
    title: "Cálculo 3",
    summary:
      "Curvas e superfícies, várias variáveis e integrais duplas, triplas, de linha e de superfície, na ordem da UFV.",
    modules: calculo3UfvModules(anyLesson),
  }),
  course({
    slug: "ufv-fisica-1",
    area: "fisica",
    institution: UFV,
    title: "Física 1",
    summary:
      "Grandezas físicas, cinemática, leis de Newton, energia, partículas, rotação, estática, MHS e gravitação, na ordem da UFV.",
    modules: fisica1UfvModules(anyLesson, ufvExtras),
  }),
  course({
    slug: "ufv-fisica-2",
    area: "fisica",
    institution: UFV,
    title: "Física 2",
    summary:
      "Fluidos, ondas, ondas eletromagnéticas, óptica geométrica e física e termodinâmica, na ordem da UFV.",
    modules: fisica2UfvModules(anyLesson, ufvExtras),
  }),
  course({
    slug: "ufv-fisica-3",
    area: "fisica",
    institution: UFV,
    title: "Física 3",
    summary:
      "Eletricidade, circuitos elétricos e magnetismo, na ordem da UFV.",
    modules: fisica3UfvModules(anyLesson),
  }),
];

const UFBA = "emec-578";

const ufbaCourses: Course[] = [
  course({
    slug: "ufba-calculo-a",
    area: "calculo",
    institution: UFBA,
    title: "Cálculo A",
    summary:
      "Pré-Cálculo, limites, derivadas e aplicações, Taylor, integrais e aplicações, na ordem da UFBA.",
    modules: calculoAUfbaModules(anyLesson, aproximacaoDeFuncoes),
  }),
  course({
    slug: "ufba-calculo-b",
    area: "calculo",
    institution: UFBA,
    title: "Cálculo B",
    summary:
      "Aplicações de integrais, curvas, várias variáveis e integrais duplas, triplas, de linha e de superfície, na ordem da UFBA.",
    modules: calculoBUfbaModules(anyLesson),
  }),
  course({
    slug: "ufba-calculo-c",
    area: "calculo",
    institution: UFBA,
    title: "Cálculo C",
    summary:
      "EDOs de 1ª e 2ª ordem, sistemas de EDO, Laplace, séries e séries de potência, na ordem da UFBA.",
    modules: calculoCUfbaModules(anyLesson),
  }),
  course({
    slug: "ufba-fisica-geral-e-experimental-1",
    area: "fisica",
    institution: UFBA,
    title: "Física Geral e Experimental I",
    summary:
      "Grandezas físicas, cinemática, leis de Newton, energia, sistemas de partículas, rotação e gravitação, na ordem da UFBA.",
    modules: fisica1UfbaModules(anyLesson),
  }),
  course({
    slug: "ufba-fisica-geral-e-experimental-2",
    area: "fisica",
    institution: UFBA,
    title: "Física Geral e Experimental II",
    summary:
      "MHS, ondas, fluidos e termodinâmica, na ordem da UFBA.",
    modules: fisica2UfbaModules(anyLesson),
  }),
  course({
    slug: "ufba-fisica-geral-e-experimental-3",
    area: "fisica",
    institution: UFBA,
    title: "Física Geral e Experimental III",
    summary:
      "Eletricidade, magnetismo e ondas eletromagnéticas, na ordem da UFBA.",
    modules: fisica3UfbaModules(anyLesson),
  }),
];

const UFRN = "emec-570";

const ufrnExtras: UfrnExtras = { taylorTresVariaveis, fourierTopicosAvancados };

const ufrnCourses: Course[] = [
  course({
    slug: "ufrn-pre-calculo",
    area: "calculo",
    institution: UFRN,
    title: "Pré-Cálculo",
    summary:
      "Lógica, conjuntos, polinômios, trigonometria, equações, funções e inequações, na ordem da UFRN.",
    modules: preCalculoUfrnModules(anyLesson),
  }),
  course({
    slug: "ufrn-calculo-1",
    area: "calculo",
    institution: UFRN,
    title: "Cálculo I",
    summary:
      "Equações e funções, limites, derivadas, esboço de gráfico, Taylor e integrais, na ordem da UFRN.",
    modules: calculo1UfrnModules(anyLesson),
  }),
  course({
    slug: "ufrn-calculo-2",
    area: "calculo",
    institution: UFRN,
    title: "Cálculo II",
    summary:
      "Integrais e aplicações, curvas, várias variáveis, funções vetoriais, Taylor e séries, na ordem da UFRN.",
    modules: calculo2UfrnModules(anyLesson, ufrnExtras),
  }),
  course({
    slug: "ufrn-calculo-3",
    area: "calculo",
    institution: UFRN,
    title: "Cálculo III",
    summary:
      "Integrais duplas, triplas, de linha e de superfície, séries e séries de potência, na ordem da UFRN.",
    modules: calculo3UfrnModules(anyLesson),
  }),
  course({
    slug: "ufrn-equacoes-diferenciais",
    area: "calculo",
    institution: UFRN,
    title: "Equações Diferenciais",
    summary:
      "EDOs de 2ª ordem, sistemas de EDO, Laplace, série de Fourier e EDPs, na ordem da UFRN.",
    modules: edoUfrnModules(anyLesson, ufrnExtras),
  }),
  course({
    slug: "ufrn-introducao-a-fisica-classica-1",
    area: "fisica",
    institution: UFRN,
    title: "Introdução à Física Clássica I",
    summary:
      "Grandezas físicas, cinemática, leis de Newton, energia, sistemas de partículas, rotação e MHS, na ordem da UFRN.",
    modules: fisicaClassica1UfrnModules(anyLesson),
  }),
  course({
    slug: "ufrn-introducao-a-fisica-classica-2",
    area: "fisica",
    institution: UFRN,
    title: "Introdução à Física Clássica II",
    summary:
      "Fluidos, MHS, ondas e termodinâmica, na ordem da UFRN.",
    modules: fisicaClassica2UfrnModules(anyLesson),
  }),
  course({
    slug: "ufrn-introducao-a-fisica-classica-3",
    area: "fisica",
    institution: UFRN,
    title: "Introdução à Física Clássica III",
    summary:
      "Eletricidade, circuitos elétricos, magnetismo e ondas eletromagnéticas, na ordem da UFRN.",
    modules: fisicaClassica3UfrnModules(anyLesson),
  }),
];

const UFPE = "emec-580";

const ufpeCourses: Course[] = [
  course({
    slug: "ufpe-calculo-1",
    area: "calculo",
    institution: UFPE,
    title: "Cálculo 1",
    summary:
      "Limites, derivadas e aplicações, integrais e aplicações, na ordem da UFPE.",
    modules: calculo1UfpeModules(anyLesson),
  }),
  course({
    slug: "ufpe-calculo-2",
    area: "calculo",
    institution: UFPE,
    title: "Cálculo 2",
    summary:
      "Cônicas e superfícies, funções de várias variáveis e integrais duplas e triplas, na ordem da UFPE.",
    modules: calculo2UfpeModules(anyLesson),
  }),
  course({
    slug: "ufpe-calculo-3",
    area: "calculo",
    institution: UFPE,
    title: "Cálculo 3",
    summary:
      "Curvas, funções vetoriais, integrais de linha e de superfície, séries e séries de potência, na ordem da UFPE.",
    modules: calculo3UfpeModules(anyLesson),
  }),
  course({
    slug: "ufpe-calculo-4",
    area: "calculo",
    institution: UFPE,
    title: "Cálculo 4",
    summary:
      "EDOs de 1ª e 2ª ordem, Transformada de Laplace, série de Fourier e EDPs, na ordem da UFPE.",
    modules: calculo4UfpeModules(anyLesson, fourierTopicosAvancados),
  }),
  course({
    slug: "ufpe-fisica-1",
    area: "fisica",
    institution: UFPE,
    title: "Física 1",
    summary:
      "Cinemática, leis de Newton, energia, sistemas de partículas e rotação, na ordem da UFPE.",
    modules: fisica1UfpeModules(anyLesson),
  }),
  course({
    slug: "ufpe-fisica-2",
    area: "fisica",
    institution: UFPE,
    title: "Física 2",
    summary:
      "Estática, gravitação, fluidos, MHS, ondas e termodinâmica, na ordem da UFPE.",
    modules: fisica2UfpeModules(anyLesson),
  }),
  course({
    slug: "ufpe-fisica-3",
    area: "fisica",
    institution: UFPE,
    title: "Física 3",
    summary:
      "Eletricidade, circuitos elétricos, magnetismo e ondas eletromagnéticas, na ordem da UFPE.",
    modules: fisica3UfpeModules(anyLesson),
  }),
  course({
    slug: "ufpe-fisica-4",
    area: "fisica",
    institution: UFPE,
    title: "Física 4",
    summary:
      "Ondas eletromagnéticas, óptica geométrica e física, relatividade e quântica, na ordem da UFPE.",
    modules: fisica4UfpeModules(anyLesson, { espelhos: espelhosELentes, refracao: refracaoEmSuperficiesEsfericas }),
  }),
];

const UFRGS = "emec-581";

const ufrgsOptica: UfrgsOptica = {
  equilibrio2D3D: equilibrioEmCorpos2D3D,
  espelhos: espelhosELentes,
  refracao: refracaoEmSuperficiesEsfericas,
};

const ufrgsCourses: Course[] = [
  course({
    slug: "ufrgs-calculo-e-geometria-analitica-1",
    area: "calculo",
    institution: UFRGS,
    title: "Cálculo e Geometria Analítica I",
    summary:
      "Limites, derivadas e aplicações, integrais e aplicações, na ordem da UFRGS.",
    modules: cga1UfrgsModules(anyLesson),
  }),
  course({
    slug: "ufrgs-calculo-e-geometria-analitica-2",
    area: "calculo",
    institution: UFRGS,
    title: "Cálculo e Geometria Analítica II",
    summary:
      "Funções de várias variáveis, integrais duplas e triplas, séries e séries de potência, na ordem da UFRGS.",
    modules: cga2UfrgsModules(anyLesson),
  }),
  course({
    slug: "ufrgs-equacoes-diferenciais",
    area: "calculo",
    institution: UFRGS,
    title: "Equações Diferenciais",
    summary:
      "EDOs de 1ª e 2ª ordem, sistemas de EDO, série de Fourier, EDPs e séries de potência, na ordem da UFRGS.",
    modules: edoUfrgsModules(anyLesson),
  }),
  course({
    slug: "ufrgs-calculo-2a",
    area: "calculo",
    institution: UFRGS,
    title: "Cálculo IIA",
    summary:
      "Curvas, várias variáveis, integrais duplas, triplas e de linha, séries e séries de potência, na ordem da UFRGS.",
    modules: calculo2aUfrgsModules(anyLesson),
  }),
  course({
    slug: "ufrgs-fisica-1c",
    area: "fisica",
    institution: UFRGS,
    title: "Física 1C",
    summary:
      "Grandezas físicas, cinemática, Newton, gravitação, energia, partículas, rotação, estática e MHS, na ordem da UFRGS.",
    modules: fisica1cUfrgsModules(anyLesson, ufrgsOptica),
  }),
  course({
    slug: "ufrgs-fisica-3c",
    area: "fisica",
    institution: UFRGS,
    title: "Física 3C",
    summary:
      "Termodinâmica, ondas eletromagnéticas, ondas, MHS e óptica geométrica, na ordem da UFRGS.",
    modules: fisica3cUfrgsModules(anyLesson, ufrgsOptica),
  }),
  course({
    slug: "ufrgs-fisica-geral-eletromagnetismo",
    area: "fisica",
    institution: UFRGS,
    title: "Física Geral - Eletromagnetismo",
    summary:
      "Eletricidade, circuitos elétricos e magnetismo, na ordem da UFRGS.",
    modules: eletromagnetismoUfrgsModules(anyLesson),
  }),
  course({
    slug: "ufrgs-fisica-3d",
    area: "fisica",
    institution: UFRGS,
    title: "Física 3D",
    summary:
      "Ondas, ondas eletromagnéticas, óptica geométrica e física e relatividade, na ordem da UFRGS.",
    modules: fisica3dUfrgsModules(anyLesson, ufrgsOptica),
  }),
];

const UFSC = "emec-585";

const ufscExtras: UfscExtras = { aproximacaoDeFuncoes, fourierTopicosAvancados };

const ufscCourses: Course[] = [
  course({
    slug: "ufsc-pre-calculo",
    area: "calculo",
    institution: UFSC,
    title: "Pré-Cálculo",
    summary:
      "Conjuntos, polinômios, trigonometria, equações, funções e inequações, na ordem da UFSC.",
    modules: preCalculoUfscModules(anyLesson),
  }),
  course({
    slug: "ufsc-calculo-a",
    area: "calculo",
    institution: UFSC,
    title: "Cálculo A",
    summary:
      "Pré-Cálculo, limites, derivadas e aplicações e introdução à integral, na ordem da UFSC.",
    modules: calculoAUfscModules(anyLesson, ufscExtras),
  }),
  course({
    slug: "ufsc-calculo-b",
    area: "calculo",
    institution: UFSC,
    title: "Cálculo B",
    summary:
      "Integrais e aplicações, funções de várias variáveis e integrais duplas e triplas, na ordem da UFSC.",
    modules: calculoBUfscModules(anyLesson),
  }),
  course({
    slug: "ufsc-calculo-c",
    area: "calculo",
    institution: UFSC,
    title: "Cálculo C",
    summary:
      "Funções vetoriais, curvas, integrais de linha e de superfície, EDOs e Laplace, na ordem da UFSC.",
    modules: calculoCUfscModules(anyLesson),
  }),
  course({
    slug: "ufsc-calculo-d",
    area: "calculo",
    institution: UFSC,
    title: "Cálculo D",
    summary:
      "Sequências e séries, séries de potência, série de Fourier e EDPs, na ordem da UFSC.",
    modules: calculoDUfscModules(anyLesson, ufscExtras),
  }),
  course({
    slug: "ufsc-calculo-1",
    area: "calculo",
    institution: UFSC,
    title: "Cálculo 1",
    summary:
      "Funções, limites, derivadas e aplicações, Taylor e integrais, na ordem da UFSC.",
    modules: calculo1UfscModules(anyLesson, ufscExtras),
  }),
  course({
    slug: "ufsc-calculo-2",
    area: "calculo",
    institution: UFSC,
    title: "Cálculo 2",
    summary:
      "Aplicações de integrais, várias variáveis, EDOs e Transformada de Laplace, na ordem da UFSC.",
    modules: calculo2UfscModules(anyLesson),
  }),
  course({
    slug: "ufsc-calculo-3",
    area: "calculo",
    institution: UFSC,
    title: "Cálculo 3",
    summary:
      "Integrais duplas e triplas, várias variáveis, funções vetoriais, curvas e integrais de linha e de superfície, na ordem da UFSC.",
    modules: calculo3UfscModules(anyLesson),
  }),
  course({
    slug: "ufsc-series-e-equacoes-diferenciais",
    area: "calculo",
    institution: UFSC,
    title: "Séries e Equações Diferenciais",
    summary:
      "Sequências e séries, EDOs, séries de potência, sistemas de EDO e Laplace, na ordem da UFSC.",
    modules: seriesEdUfscModules(anyLesson),
  }),
  course({
    slug: "ufsc-fisica-1",
    area: "fisica",
    institution: UFSC,
    title: "Física 1",
    summary:
      "Grandezas físicas, cinemática, leis de Newton, energia e sistemas de partículas, na ordem da UFSC.",
    modules: fisica1UfscModules(anyLesson),
  }),
  course({
    slug: "ufsc-fisica-2",
    area: "fisica",
    institution: UFSC,
    title: "Física 2",
    summary:
      "Movimento circular, rotação, estática, MHS, ondas, fluidos e termodinâmica, na ordem da UFSC.",
    modules: fisica2UfscModules(anyLesson, equilibrioEmCorpos2D3D),
  }),
  course({
    slug: "ufsc-fisica-3",
    area: "fisica",
    institution: UFSC,
    title: "Física 3",
    summary:
      "Eletricidade, circuitos elétricos e magnetismo, na ordem da UFSC.",
    modules: fisica3UfscModules(anyLesson),
  }),
  course({
    slug: "ufsc-fisica-4",
    area: "fisica",
    institution: UFSC,
    title: "Física 4",
    summary:
      "Indução, ondas eletromagnéticas, óptica física, relatividade e quântica, na ordem da UFSC.",
    modules: fisica4UfscModules(anyLesson),
  }),
];

const UTFPR = "emec-588";

const utfprCourses: Course[] = [
  course({
    slug: "utfpr-calculo-1",
    area: "calculo",
    institution: UTFPR,
    title: "Cálculo I",
    summary:
      "Pré-Cálculo, limites, derivadas e aplicações, integrais e aplicações, na ordem da UTFPR.",
    modules: calculo1UtfprModules(anyLesson, aproximacaoDeFuncoes),
  }),
  course({
    slug: "utfpr-calculo-2",
    area: "calculo",
    institution: UTFPR,
    title: "Cálculo II",
    summary:
      "Funções de várias variáveis e integrais duplas e triplas, na ordem da UTFPR.",
    modules: calculo2UtfprModules(anyLesson),
  }),
  course({
    slug: "utfpr-calculo-3",
    area: "calculo",
    institution: UTFPR,
    title: "Cálculo III",
    summary:
      "Integrais de linha e de superfície, sequências e séries e séries de potência, na ordem da UTFPR.",
    modules: calculo3UtfprModules(anyLesson),
  }),
  course({
    slug: "utfpr-equacoes-diferenciais-ordinarias",
    area: "calculo",
    institution: UTFPR,
    title: "Equações Diferenciais Ordinárias",
    summary:
      "EDOs de 1ª e 2ª ordem, sistemas de EDO, soluções por séries, série de Fourier e EDPs, na ordem da UTFPR.",
    modules: edoUtfprModules(anyLesson),
  }),
  course({
    slug: "utfpr-fisica-1",
    area: "fisica",
    institution: UTFPR,
    title: "Física I",
    summary:
      "Grandezas físicas, cinemática, leis de Newton, energia, sistemas de partículas e rotação, na ordem da UTFPR.",
    modules: fisica1UtfprModules(anyLesson),
  }),
  course({
    slug: "utfpr-fisica-2",
    area: "fisica",
    institution: UTFPR,
    title: "Física II",
    summary:
      "Gravitação, MHS, ondas, óptica geométrica, fluidos e termodinâmica, na ordem da UTFPR.",
    modules: fisica2UtfprModules(anyLesson, { espelhos: espelhosELentes, refracao: refracaoEmSuperficiesEsfericas }),
  }),
  course({
    slug: "utfpr-fisica-3",
    area: "fisica",
    institution: UTFPR,
    title: "Física III",
    summary:
      "Eletricidade, circuitos elétricos e magnetismo, na ordem da UTFPR.",
    modules: fisica3UtfprModules(anyLesson),
  }),
];

const UFC = "emec-583";

const ufcCourses: Course[] = [
  course({
    slug: "ufc-matematica-aplicada",
    area: "calculo",
    institution: UFC,
    title: "Matemática Aplicada",
    summary:
      "EDOs, sistemas de EDO, Laplace, séries, séries de potência, série de Fourier e EDPs, na ordem da UFC.",
    modules: matematicaAplicadaUfcModules(anyLesson),
  }),
  course({
    slug: "ufc-calculo-fundamental",
    area: "calculo",
    institution: UFC,
    title: "Cálculo Fundamental",
    summary:
      "Limites, derivadas e aplicações, integrais e aplicações e curvas e superfícies, na ordem da UFC.",
    modules: calculoFundamentalUfcModules(anyLesson),
  }),
  course({
    slug: "ufc-calculo-vetorial-aplicado",
    area: "calculo",
    institution: UFC,
    title: "Cálculo Vetorial Aplicado",
    summary:
      "Funções vetoriais, Taylor, Fourier e integrais duplas, triplas, de linha e de superfície, na ordem da UFC.",
    modules: calculoVetorialUfcModules(anyLesson, taylorTresVariaveis),
  }),
  course({
    slug: "ufc-fisica-fundamental",
    area: "fisica",
    institution: UFC,
    title: "Física Fundamental",
    summary:
      "Grandezas físicas, cinemática, Newton, energia, partículas, MHS, gravitação, fluidos e termodinâmica, na ordem da UFC.",
    modules: fisicaFundamentalUfcModules(anyLesson),
  }),
  course({
    slug: "ufc-fisica-ondulatoria-e-de-particulas",
    area: "fisica",
    institution: UFC,
    title: "Física Ondulatória e de Partículas",
    summary:
      "Ondas eletromagnéticas, fenômenos da luz, óptica física, relatividade e quântica, na ordem da UFC.",
    modules: fisicaOndulatoriaUfcModules(anyLesson),
  }),
  course({
    slug: "ufc-eletromagnetismo",
    area: "fisica",
    institution: UFC,
    title: "Eletromagnetismo",
    summary:
      "Eletricidade, circuitos elétricos, magnetismo e ondas eletromagnéticas, na ordem da UFC.",
    modules: eletromagnetismoUfcModules(anyLesson),
  }),
];

const UFU = "emec-17";

const ufuCourses: Course[] = [
  course({
    slug: "ufu-calculo-1",
    area: "calculo",
    institution: UFU,
    title: "Cálculo 1",
    summary:
      "Pré-Cálculo, limites, derivadas e aplicações e integrais, na ordem da UFU.",
    modules: calculo1UfuModules(anyLesson, aproximacaoDeFuncoes),
  }),
  course({
    slug: "ufu-calculo-2",
    area: "calculo",
    institution: UFU,
    title: "Cálculo 2",
    summary:
      "Integrais e aplicações, várias variáveis, integrais duplas e triplas e curvas, na ordem da UFU.",
    modules: calculo2UfuModules(anyLesson),
  }),
  course({
    slug: "ufu-calculo-3",
    area: "calculo",
    institution: UFU,
    title: "Cálculo 3",
    summary:
      "Funções vetoriais, várias variáveis e integrais duplas, triplas, de linha e de superfície, na ordem da UFU.",
    modules: calculo3UfuModules(anyLesson),
  }),
  course({
    slug: "ufu-fisica-1",
    area: "fisica",
    institution: UFU,
    title: "Física 1",
    summary:
      "Cinemática, leis de Newton, energia, sistemas de partículas e rotação, na ordem da UFU.",
    modules: fisica1UfuModules(anyLesson),
  }),
  course({
    slug: "ufu-fisica-2",
    area: "fisica",
    institution: UFU,
    title: "Física 2",
    summary:
      "Eletricidade, circuitos elétricos, magnetismo e quântica, na ordem da UFU.",
    modules: fisica2UfuModules(anyLesson),
  }),
  course({
    slug: "ufu-fisica-3",
    area: "fisica",
    institution: UFU,
    title: "Física 3",
    summary:
      "Fluidos, termodinâmica, ondas e óptica física, na ordem da UFU.",
    modules: fisica3UfuModules(anyLesson),
  }),
  course({
    slug: "ufu-eletromagnetismo",
    area: "fisica",
    institution: UFU,
    title: "Eletromagnetismo",
    summary:
      "Eletricidade, magnetismo e ondas eletromagnéticas, na ordem da UFU.",
    modules: eletromagnetismoUfuModules(anyLesson),
  }),
];

const UFJF = "emec-576";

const ufjfExtras: UfjfExtras = { aproximacaoDeFuncoes, fourierTopicosAvancados };

const ufjfCourses: Course[] = [
  course({
    slug: "ufjf-calculo-1",
    area: "calculo",
    institution: UFJF,
    title: "Cálculo 1",
    summary:
      "Pré-Cálculo, limites, derivadas e aplicações e polinômio de Taylor, na ordem da UFJF.",
    modules: calculo1UfjfModules(anyLesson, ufjfExtras),
  }),
  course({
    slug: "ufjf-calculo-2",
    area: "calculo",
    institution: UFJF,
    title: "Cálculo 2",
    summary:
      "Integrais e aplicações, quádricas e funções de várias variáveis, na ordem da UFJF.",
    modules: calculo2UfjfModules(anyLesson),
  }),
  course({
    slug: "ufjf-calculo-3",
    area: "calculo",
    institution: UFJF,
    title: "Cálculo 3",
    summary:
      "Funções vetoriais, várias variáveis, curvas e integrais duplas, triplas, de linha e de superfície, na ordem da UFJF.",
    modules: calculo3UfjfModules(anyLesson),
  }),
  course({
    slug: "ufjf-equacoes-diferenciais-1",
    area: "calculo",
    institution: UFJF,
    title: "Equações Diferenciais I",
    summary:
      "Sequências e séries, EDOs de 1ª e 2ª ordem e séries de potência, na ordem da UFJF.",
    modules: ed1UfjfModules(anyLesson),
  }),
  course({
    slug: "ufjf-equacoes-diferenciais-2",
    area: "calculo",
    institution: UFJF,
    title: "Equações Diferenciais II",
    summary:
      "Transformada de Laplace, série de Fourier e EDPs, na ordem da UFJF.",
    modules: ed2UfjfModules(anyLesson, ufjfExtras),
  }),
  course({
    slug: "ufjf-fisica-1",
    area: "fisica",
    institution: UFJF,
    title: "Física 1",
    summary:
      "Cinemática, leis de Newton, energia, sistemas de partículas e rotação, na ordem da UFJF.",
    modules: fisica1UfjfModules(anyLesson),
  }),
  course({
    slug: "ufjf-fisica-2",
    area: "fisica",
    institution: UFJF,
    title: "Física 2",
    summary:
      "Gravitação, fluidos, MHS, ondas e termodinâmica, na ordem da UFJF.",
    modules: fisica2UfjfModules(anyLesson),
  }),
  course({
    slug: "ufjf-fisica-3",
    area: "fisica",
    institution: UFJF,
    title: "Física 3",
    summary:
      "Eletricidade, circuitos elétricos, magnetismo e ondas eletromagnéticas, na ordem da UFJF.",
    modules: fisica3UfjfModules(anyLesson),
  }),
  course({
    slug: "ufjf-fisica-4",
    area: "fisica",
    institution: UFJF,
    title: "Física 4",
    summary:
      "Ondas eletromagnéticas, óptica, quântica e relatividade, na ordem da UFJF.",
    modules: fisica4UfjfModules(anyLesson, { espelhos: espelhosELentes, refracao: refracaoEmSuperficiesEsfericas }),
  }),
];

const UFMS = "emec-694";

const ufmsExtras: UfmsExtras = { aproximacaoDeFuncoes, fourierTopicosAvancados };

const ufmsCourses: Course[] = [
  course({
    slug: "ufms-calculo-1",
    area: "calculo",
    institution: UFMS,
    title: "Cálculo I",
    summary:
      "Pré-Cálculo, limites, derivadas e aplicações, integrais e aplicações, na ordem da UFMS.",
    modules: calculo1UfmsModules(anyLesson, ufmsExtras),
  }),
  course({
    slug: "ufms-calculo-2",
    area: "calculo",
    institution: UFMS,
    title: "Cálculo II",
    summary:
      "Integrais e aplicações, sequências e séries, funções vetoriais e várias variáveis, na ordem da UFMS.",
    modules: calculo2UfmsModules(anyLesson),
  }),
  course({
    slug: "ufms-calculo-3",
    area: "calculo",
    institution: UFMS,
    title: "Cálculo III",
    summary:
      "Integrais duplas, triplas, de linha e de superfície, EDOs e sistemas de EDO, na ordem da UFMS.",
    modules: calculo3UfmsModules(anyLesson),
  }),
  course({
    slug: "ufms-equacoes-diferenciais",
    area: "calculo",
    institution: UFMS,
    title: "Equações Diferenciais",
    summary:
      "Transformada de Laplace, séries de potência, série de Fourier e EDPs, na ordem da UFMS.",
    modules: edoUfmsModules(anyLesson, ufmsExtras),
  }),
  course({
    slug: "ufms-fisica-1",
    area: "fisica",
    institution: UFMS,
    title: "Física I",
    summary:
      "Grandezas físicas, cinemática, leis de Newton, energia, partículas, rotação e estática, na ordem da UFMS.",
    modules: fisica1UfmsModules(anyLesson, equilibrioEmCorpos2D3D),
  }),
  course({
    slug: "ufms-fisica-2",
    area: "fisica",
    institution: UFMS,
    title: "Física II",
    summary:
      "Gravitação, MHS, ondas, fluidos e termodinâmica, na ordem da UFMS.",
    modules: fisica2UfmsModules(anyLesson),
  }),
  course({
    slug: "ufms-fisica-3",
    area: "fisica",
    institution: UFMS,
    title: "Física III",
    summary:
      "Eletricidade, circuitos elétricos, magnetismo e ondas eletromagnéticas, na ordem da UFMS.",
    modules: fisica3UfmsModules(anyLesson),
  }),
];

const UFPA = "emec-569";

const ufpaCourses: Course[] = [
  course({
    slug: "ufpa-calculo-1",
    area: "calculo",
    institution: UFPA,
    title: "Cálculo I",
    summary:
      "Limites, derivadas e aplicações, integrais e aplicações, na ordem da UFPA.",
    modules: calculo1UfpaModules(anyLesson),
  }),
  course({
    slug: "ufpa-calculo-2",
    area: "calculo",
    institution: UFPA,
    title: "Cálculo II",
    summary:
      "Curvas e superfícies, várias variáveis e integrais duplas, triplas, de linha e de superfície, na ordem da UFPA.",
    modules: calculo2UfpaModules(anyLesson),
  }),
  course({
    slug: "ufpa-calculo-3",
    area: "calculo",
    institution: UFPA,
    title: "Cálculo III",
    summary:
      "EDOs de 1ª e 2ª ordem, sistemas de EDO e Transformada de Laplace, na ordem da UFPA.",
    modules: calculo3UfpaModules(anyLesson),
  }),
  course({
    slug: "ufpa-fisica-fundamental-1",
    area: "fisica",
    institution: UFPA,
    title: "Física Fundamental I",
    summary:
      "Grandezas físicas, cinemática, sistemas de partículas, energia, rotação e gravitação, na ordem da UFPA.",
    modules: fisicaFundamental1UfpaModules(anyLesson),
  }),
  course({
    slug: "ufpa-fisica-fundamental-2",
    area: "fisica",
    institution: UFPA,
    title: "Física Fundamental II",
    summary:
      "MHS, ondas, gravitação, fluidos e termodinâmica, na ordem da UFPA.",
    modules: fisicaFundamental2UfpaModules(anyLesson),
  }),
];

const UFCG = "emec-2564";

const ufcgCourses: Course[] = [
  course({
    slug: "ufcg-calculo-diferencial-e-integral-1",
    area: "calculo",
    institution: UFCG,
    title: "Cálculo Diferencial e Integral I",
    summary:
      "Pré-Cálculo, limites, derivadas e aplicações e introdução à integral, na ordem da UFCG.",
    modules: cdi1UfcgModules(anyLesson),
  }),
  course({
    slug: "ufcg-calculo-diferencial-e-integral-2",
    area: "calculo",
    institution: UFCG,
    title: "Cálculo Diferencial e Integral II",
    summary:
      "Integrais e aplicações, sequências e séries e séries de potência, na ordem da UFCG.",
    modules: cdi2UfcgModules(anyLesson),
  }),
  course({
    slug: "ufcg-calculo-diferencial-e-integral-3",
    area: "calculo",
    institution: UFCG,
    title: "Cálculo Diferencial e Integral III",
    summary:
      "Várias variáveis, funções vetoriais e integrais duplas, triplas, de linha e de superfície, na ordem da UFCG.",
    modules: cdi3UfcgModules(anyLesson),
  }),
  course({
    slug: "ufcg-equacoes-diferenciais-lineares",
    area: "calculo",
    institution: UFCG,
    title: "Equações Diferenciais Lineares",
    summary:
      "EDOs de 1ª e 2ª ordem e sistemas de EDO, na ordem da UFCG.",
    modules: edlUfcgModules(anyLesson),
  }),
  course({
    slug: "ufcg-fisica-1",
    area: "fisica",
    institution: UFCG,
    title: "Física I",
    summary:
      "Cinemática, leis de Newton, energia, sistemas de partículas e rotação, na ordem da UFCG.",
    modules: fisica1UfcgModules(anyLesson),
  }),
  course({
    slug: "ufcg-fisica-2",
    area: "fisica",
    institution: UFCG,
    title: "Física II",
    summary:
      "Fluidos, MHS, ondas e termodinâmica, na ordem da UFCG.",
    modules: fisica2UfcgModules(anyLesson),
  }),
];

const UFMT = "emec-1";

const ufmtCourses: Course[] = [
  course({
    slug: "ufmt-calculo-1",
    area: "calculo",
    institution: UFMT,
    title: "Cálculo I",
    summary:
      "Limites, derivadas e aplicações e integrais, na ordem da UFMT.",
    modules: calculo1UfmtModules(anyLesson),
  }),
  course({
    slug: "ufmt-calculo-2",
    area: "calculo",
    institution: UFMT,
    title: "Cálculo II",
    summary:
      "Integrais, sequências e séries e séries de potência, na ordem da UFMT.",
    modules: calculo2UfmtModules(anyLesson),
  }),
  course({
    slug: "ufmt-calculo-3",
    area: "calculo",
    institution: UFMT,
    title: "Cálculo III",
    summary:
      "Funções de várias variáveis e integrais duplas e triplas, na ordem da UFMT.",
    modules: calculo3UfmtModules(anyLesson),
  }),
  course({
    slug: "ufmt-calculo-4",
    area: "calculo",
    institution: UFMT,
    title: "Cálculo IV",
    summary:
      "Integrais de linha, EDOs de 1ª e 2ª ordem, série de Fourier e Transformada de Laplace, na ordem da UFMT.",
    modules: calculo4UfmtModules(anyLesson),
  }),
  course({
    slug: "ufmt-fisica-1",
    area: "fisica",
    institution: UFMT,
    title: "Física I",
    summary:
      "Cinemática, leis de Newton, energia, sistemas de partículas e rotação, na ordem da UFMT.",
    modules: fisica1UfmtModules(anyLesson),
  }),
  course({
    slug: "ufmt-fisica-2",
    area: "fisica",
    institution: UFMT,
    title: "Física II",
    summary:
      "Gravitação, MHS, ondas e termodinâmica, na ordem da UFMT.",
    modules: fisica2UfmtModules(anyLesson),
  }),
  course({
    slug: "ufmt-fisica-3",
    area: "fisica",
    institution: UFMT,
    title: "Física III",
    summary:
      "Eletricidade e magnetismo, na ordem da UFMT.",
    modules: fisica3UfmtModules(anyLesson),
  }),
  course({
    slug: "ufmt-fisica-4",
    area: "fisica",
    institution: UFMT,
    title: "Física IV",
    summary:
      "Ondas eletromagnéticas, fenômenos da luz e óptica geométrica e física, na ordem da UFMT.",
    modules: fisica4UfmtModules(anyLesson, { espelhos: espelhosELentes, refracao: refracaoEmSuperficiesEsfericas }),
  }),
];

const UFS = "emec-3";

const ufsExtras: UfsExtras = { aproximacaoDeFuncoes, fourierTopicosAvancados };

const ufsFisica: UfsFisicaExtras = {
  equilibrio2D3D: equilibrioEmCorpos2D3D,
  espelhos: espelhosELentes,
  refracao: refracaoEmSuperficiesEsfericas,
};

const ufsCourses: Course[] = [
  course({
    slug: "ufs-calculo-1",
    area: "calculo",
    institution: UFS,
    title: "Cálculo 1",
    summary:
      "Limites, derivadas e aplicações, integrais e aplicações, na ordem da UFS.",
    modules: calculo1UfsModules(anyLesson, ufsExtras),
  }),
  course({
    slug: "ufs-calculo-2",
    area: "calculo",
    institution: UFS,
    title: "Cálculo 2",
    summary:
      "Sequências e séries, séries de potência, curvas e funções de várias variáveis, na ordem da UFS.",
    modules: calculo2UfsModules(anyLesson),
  }),
  course({
    slug: "ufs-calculo-3",
    area: "calculo",
    institution: UFS,
    title: "Cálculo 3",
    summary:
      "Integrais duplas, triplas, de linha e de superfície, na ordem da UFS.",
    modules: calculo3UfsModules(anyLesson),
  }),
  course({
    slug: "ufs-calculo-4",
    area: "calculo",
    institution: UFS,
    title: "Cálculo 4",
    summary:
      "EDOs de 1ª e 2ª ordem, Transformada de Laplace, série de Fourier e EDPs, na ordem da UFS.",
    modules: calculo4UfsModules(anyLesson, ufsExtras),
  }),
  course({
    slug: "ufs-equacoes-diferenciais-ordinarias",
    area: "calculo",
    institution: UFS,
    title: "Equações Diferenciais Ordinárias",
    summary:
      "EDOs de 1ª ordem, Transformada de Laplace e sistemas de EDO, na ordem da UFS.",
    modules: edoUfsModules(anyLesson),
  }),
  course({
    slug: "ufs-fisica-a",
    area: "fisica",
    institution: UFS,
    title: "Física A",
    summary:
      "Cinemática, leis de Newton, energia, partículas, rotação, estática e MHS, na ordem da UFS.",
    modules: fisicaAUfsModules(anyLesson, ufsFisica),
  }),
  course({
    slug: "ufs-fisica-b",
    area: "fisica",
    institution: UFS,
    title: "Física B",
    summary:
      "Relatividade, gravitação, eletricidade, circuitos, magnetismo e ondas eletromagnéticas, na ordem da UFS.",
    modules: fisicaBUfsModules(anyLesson),
  }),
  course({
    slug: "ufs-fisica-c",
    area: "fisica",
    institution: UFS,
    title: "Física C",
    summary:
      "MHS, ondas, ondas eletromagnéticas, óptica, relatividade e quântica, na ordem da UFS.",
    modules: fisicaCUfsModules(anyLesson, ufsFisica),
  }),
];

const UFMA = "emec-548";

const ufmaCourses: Course[] = [
  course({
    slug: "ufma-calculo-1",
    area: "calculo",
    institution: UFMA,
    title: "Cálculo I",
    summary:
      "Pré-Cálculo, limites, derivadas e aplicações e integrais, na ordem da UFMA.",
    modules: calculo1UfmaModules(anyLesson, aproximacaoDeFuncoes),
  }),
  course({
    slug: "ufma-calculo-2",
    area: "calculo",
    institution: UFMA,
    title: "Cálculo II",
    summary:
      "Integrais, EDOs de 1ª e 2ª ordem e sequências e séries, na ordem da UFMA.",
    modules: calculo2UfmaModules(anyLesson),
  }),
  course({
    slug: "ufma-calculo-3",
    area: "calculo",
    institution: UFMA,
    title: "Cálculo III",
    summary:
      "Várias variáveis, integrais duplas, triplas, de linha e de superfície, séries, EDOs e Laplace, na ordem da UFMA.",
    modules: calculo3UfmaModules(anyLesson),
  }),
  course({
    slug: "ufma-fenomenos-mecanicos",
    area: "fisica",
    institution: UFMA,
    title: "Fenômenos Mecânicos",
    summary:
      "Grandezas físicas, cinemática, leis de Newton, energia, partículas, rotação e gravitação, na ordem da UFMA.",
    modules: fenomenosMecanicosUfmaModules(anyLesson),
  }),
  course({
    slug: "ufma-fenomenos-oscilatorios-ondas-e-optica",
    area: "fisica",
    institution: UFMA,
    title: "Fenômenos Oscilatórios, Ondas e Óptica",
    summary:
      "MHS, ondas, magnetismo, ondas eletromagnéticas, fenômenos da luz e interferência, na ordem da UFMA.",
    modules: oscilatoriosUfmaModules(anyLesson),
  }),
];

const UEM = "emec-57";

const uemFisica: UemFisicaExtras = {
  equilibrio2D3D: equilibrioEmCorpos2D3D,
  espelhos: espelhosELentes,
  refracao: refracaoEmSuperficiesEsfericas,
};

const uemCourses: Course[] = [
  course({
    slug: "uem-calculo-diferencial-e-integral-1",
    area: "calculo",
    institution: UEM,
    title: "Cálculo Diferencial e Integral 1",
    summary:
      "Pré-Cálculo, limites, derivadas, integrais e aplicações, cônicas e aplicações de derivadas, na ordem da UEM.",
    modules: cdi1UemModules(anyLesson),
  }),
  course({
    slug: "uem-calculo-diferencial-e-integral-2",
    area: "calculo",
    institution: UEM,
    title: "Cálculo Diferencial e Integral 2",
    summary:
      "Curvas, várias variáveis, funções vetoriais, Taylor e integrais duplas, triplas, de linha e de superfície, na ordem da UEM.",
    modules: cdi2UemModules(anyLesson, taylorTresVariaveis),
  }),
  course({
    slug: "uem-calculo-diferencial-e-integral-3",
    area: "calculo",
    institution: UEM,
    title: "Cálculo Diferencial e Integral 3",
    summary:
      "EDOs, sistemas de EDO, Laplace, séries, séries de potência, série de Fourier e EDPs, na ordem da UEM.",
    modules: cdi3UemModules(anyLesson),
  }),
  course({
    slug: "uem-fisica-1",
    area: "fisica",
    institution: UEM,
    title: "Física 1",
    summary:
      "Grandezas físicas, cinemática, leis de Newton, energia, sistemas de partículas e rotação, na ordem da UEM.",
    modules: fisica1UemModules(anyLesson),
  }),
  course({
    slug: "uem-fisica-2",
    area: "fisica",
    institution: UEM,
    title: "Física 2",
    summary:
      "Estática, MHS, gravitação, fluidos, termodinâmica, ondas e óptica, na ordem da UEM.",
    modules: fisica2UemModules(anyLesson, uemFisica),
  }),
  course({
    slug: "uem-fisica-3",
    area: "fisica",
    institution: UEM,
    title: "Física 3",
    summary:
      "Eletricidade, circuitos elétricos, magnetismo e ondas eletromagnéticas, na ordem da UEM.",
    modules: fisica3UemModules(anyLesson),
  }),
];

const PUC_MINAS = "emec-338";

const pucMinasCourses: Course[] = [
  course({
    slug: "puc-minas-calculo-1",
    area: "calculo",
    institution: PUC_MINAS,
    title: "Cálculo I",
    summary:
      "Pré-Cálculo, limites e derivadas, na ordem da PUC Minas.",
    modules: calculo1PucMinasModules(anyLesson),
  }),
  course({
    slug: "puc-minas-calculo-2",
    area: "calculo",
    institution: PUC_MINAS,
    title: "Cálculo II",
    summary:
      "Aplicações de derivadas, Taylor, integrais e aplicações, na ordem da PUC Minas.",
    modules: calculo2PucMinasModules(anyLesson, aproximacaoDeFuncoes),
  }),
  course({
    slug: "puc-minas-calculo-3",
    area: "calculo",
    institution: PUC_MINAS,
    title: "Cálculo III",
    summary:
      "Curvas e superfícies, várias variáveis e integrais duplas e triplas, na ordem da PUC Minas.",
    modules: calculo3PucMinasModules(anyLesson),
  }),
  course({
    slug: "puc-minas-calculo-4",
    area: "calculo",
    institution: PUC_MINAS,
    title: "Cálculo IV",
    summary:
      "Curvas e superfícies e integrais de linha e de superfície, na ordem da PUC Minas.",
    modules: calculo4PucMinasModules(anyLesson),
  }),
  course({
    slug: "puc-minas-equacoes-diferenciais",
    area: "calculo",
    institution: PUC_MINAS,
    title: "Equações Diferenciais",
    summary:
      "EDOs de 1ª e 2ª ordem, sistemas de EDO, série de Fourier, EDPs e Laplace, na ordem da PUC Minas.",
    modules: edoPucMinasModules(anyLesson),
  }),
  course({
    slug: "puc-minas-fisica-geral-1",
    area: "fisica",
    institution: PUC_MINAS,
    title: "Física Geral I",
    summary:
      "Cinemática, leis de Newton, energia, sistemas de partículas e rotação, na ordem da PUC Minas.",
    modules: fisicaGeral1PucMinasModules(anyLesson),
  }),
  course({
    slug: "puc-minas-fisica-geral-2",
    area: "fisica",
    institution: PUC_MINAS,
    title: "Física Geral II",
    summary:
      "Fluidos, termodinâmica, MHS e ondas, na ordem da PUC Minas.",
    modules: fisicaGeral2PucMinasModules(anyLesson),
  }),
  course({
    slug: "puc-minas-fisica-geral-3",
    area: "fisica",
    institution: PUC_MINAS,
    title: "Física Geral III",
    summary:
      "Eletricidade, circuitos elétricos e magnetismo, na ordem da PUC Minas.",
    modules: fisicaGeral3PucMinasModules(anyLesson),
  }),
];

const PUCPR = "emec-10";

const pucprCourses: Course[] = [
  course({
    slug: "pucpr-modelagem-de-sistemas",
    area: "calculo",
    institution: PUCPR,
    title: "Modelagem de Sistemas",
    summary:
      "Integrais, soma de Riemann, PVI e aplicações de integrais, na ordem da PUCPR.",
    modules: modelagemPucprModules(anyLesson),
  }),
  course({
    slug: "pucpr-modelagem-avancada-de-sistemas",
    area: "calculo",
    institution: PUCPR,
    title: "Modelagem Avançada de Sistemas",
    summary:
      "Quádricas, várias variáveis, integrais duplas e triplas, EDOs e Laplace, na ordem da PUCPR.",
    modules: modelagemAvancadaPucprModules(anyLesson),
  }),
  course({
    slug: "pucpr-fisica-do-movimento",
    area: "fisica",
    institution: PUCPR,
    title: "Física do Movimento",
    summary:
      "Grandezas físicas, cinemática, leis de Newton, partículas, energia, rotação e MHS, na ordem da PUCPR.",
    modules: fisicaDoMovimentoPucprModules(anyLesson),
  }),
  course({
    slug: "pucpr-eletricidade-e-aplicacoes",
    area: "fisica",
    institution: PUCPR,
    title: "Eletricidade e Aplicações",
    summary:
      "Eletricidade, circuitos elétricos e magnetismo, na ordem da PUCPR.",
    modules: eletricidadePucprModules(anyLesson),
  }),
];

const IME = "emec-633";

const imeCourses: Course[] = [
  course({
    slug: "ime-calculo-1",
    area: "calculo",
    institution: IME,
    title: "Cálculo 1",
    summary:
      "Limites, derivadas e aplicações, integrais, séries, Taylor e aplicações de integrais, na ordem do IME.",
    modules: calculo1ImeModules(anyLesson),
  }),
  course({
    slug: "ime-calculo-2",
    area: "calculo",
    institution: IME,
    title: "Cálculo 2",
    summary:
      "Várias variáveis, integrais duplas e triplas, curvas, funções vetoriais e integrais de linha e de superfície, na ordem do IME.",
    modules: calculo2ImeModules(anyLesson),
  }),
  course({
    slug: "ime-calculo-3",
    area: "calculo",
    institution: IME,
    title: "Cálculo 3",
    summary:
      "Séries, séries de potência, EDOs, sistemas de EDO, Laplace, série de Fourier e EDPs, na ordem do IME.",
    modules: calculo3ImeModules(anyLesson, fourierTopicosAvancados),
  }),
  course({
    slug: "ime-fisica-1",
    area: "fisica",
    institution: IME,
    title: "Física 1",
    summary:
      "Cinemática, leis de Newton, energia, partículas, rotação, noções de eletromagnetismo, MHS e fluidos, na ordem do IME.",
    modules: fisica1ImeModules(anyLesson),
  }),
  course({
    slug: "ime-fisica-2",
    area: "fisica",
    institution: IME,
    title: "Física 2",
    summary:
      "Eletricidade, circuitos elétricos, magnetismo e termodinâmica, na ordem do IME.",
    modules: fisica2ImeModules(anyLesson),
  }),
];

/**
 * Matemática Básica e Física Geral na versão geral (sem faculdade), com as
 * mesmas aulas da Estácio. A Física Geral entra logo depois da Física Básica.
 */
const generalMatematicaBasica = course({
  slug: "matematica-basica",
  area: "calculo",
  title: "Matemática Básica",
  summary:
    "Frações, potências e raízes, razão e proporção, porcentagem e juros, vetores e matrizes, triângulos e funções.",
  modules: matematicaBasicaModules(anyLesson),
});

const generalFisicaGeral = course({
  slug: "fisica-geral",
  area: "fisica",
  title: "Física Geral",
  summary:
    "Grandezas, cinemática, leis de Newton, energia, fluidos, calor, eletricidade e circuitos: a física dos primeiros períodos.",
  modules: basesFisicasModules(anyLesson),
});

const generalWithBasics: Course[] = generalCourses.flatMap((item) =>
  item.slug === "pre-calculo"
    ? [generalMatematicaBasica, item]
    : item.slug === "fisica-basica"
      ? [item, generalFisicaGeral]
      : [item],
);

export const courses: Course[] = [
  ...generalWithBasics,
  ...ufrjCourses,
  ...uffCourses,
  ...uerjCourses,
  ...ufrrjCourses,
  ...cefetRjCourses,
  ...pucRioCourses,
  ...estacioCourses,
  ...uspCourses,
  ...uvaCourses,
  ...unicampCourses,
  ...ufmgCourses,
  ...cefetMgCourses,
  ...ufscarCourses,
  ...ufabcCourses,
  ...ufprCourses,
  ...ufesCourses,
  ...ufopCourses,
  ...unespCourses,
  ...ufamCourses,
  ...ufpbCourses,
  ...ufpiCourses,
  ...ufgCourses,
  ...unbCourses,
  ...ufalCourses,
  ...ufvCourses,
  ...ufbaCourses,
  ...ufrnCourses,
  ...ufpeCourses,
  ...ufrgsCourses,
  ...ufscCourses,
  ...utfprCourses,
  ...ufcCourses,
  ...ufuCourses,
  ...ufjfCourses,
  ...ufmsCourses,
  ...ufpaCourses,
  ...ufcgCourses,
  ...ufmtCourses,
  ...ufsCourses,
  ...ufmaCourses,
  ...uemCourses,
  ...pucMinasCourses,
  ...pucprCourses,
  ...imeCourses,
];

export function findArea(slug: string): Area | undefined {
  return areas.find((area) => area.slug === slug);
}

export function findInstitution(slug: string | null | undefined) {
  return institutions.find((item) => item.slug === slug);
}

/** Matérias da área para uma faculdade; `null` são as que valem para todos. */
export function coursesOf(area: string, institution: string | null): Course[] {
  return courses.filter(
    (item) => item.area === area && (item.institution ?? null) === institution,
  );
}

export function findCourse(slug: string): Course | undefined {
  return courses.find((item) => item.slug === slug);
}

export function countExercises(lesson: Lesson): number {
  return lesson.exercises.reduce((total, group) => total + group.length, 0);
}

export function countCourseExercises(item: Course): number {
  return item.lessons.reduce(
    (total, lesson) => total + countExercises(lesson),
    0,
  );
}
