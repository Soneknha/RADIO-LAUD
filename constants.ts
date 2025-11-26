import { Modality, ReportTemplate } from './types';

export const INITIAL_TEMPLATES: ReportTemplate[] = [
  // =================================================================
  // RX Templates
  // =================================================================
  {
    id: 'rx-torax-padrao',
    name: 'RX Tórax (Padrão)',
    modality: Modality.RX,
    techniqueText: 'Incidências posteroanterior e perfil do tórax.',
    sections: [
      {
        id: 'parts-moles-esqueleto',
        title: 'PARTES MOLES E ESQUELETO',
        options: [
          { id: 'pm-1', label: 'Normal', text: 'Partes moles e estruturas ósseas da caixa torácica sem alterações significativas.', default: true, exclusiveGroupId: 'pm-group' },
          { id: 'pm-2', label: 'Fratura Costal', text: 'Nota-se fratura em arco costal.', exclusiveGroupId: 'pm-group' },
          { id: 'pm-3', label: 'Escoliose', text: 'Desvio scoliótico da coluna torácica.' }
        ]
      },
      {
        id: 'cupulas-diafragmaticas',
        title: 'CÚPULAS DIAFRAGMÁTICAS',
        options: [
          { id: 'dia-1', label: 'Livres', text: 'Cúpulas diafragmáticas livres e com contornos regulares.', default: true, exclusiveGroupId: 'dia-group' },
          { id: 'dia-2', label: 'Velamento', text: 'Velamento do seio costofrênico, sugerindo derrame pleural.' },
          { id: 'dia-3', label: 'Retificação', text: 'Retificação das cúpulas diafragmáticas sugerindo hiperinsuflação.' }
        ]
      },
      {
        id: 'mediastino-coracao',
        title: 'MEDIASTINO E CORAÇÃO',
        options: [
          { id: 'med-1', label: 'Topografia Habitual', text: 'Mediastino centrado. Área cardíaca dentro dos limites da normalidade.', default: true, exclusiveGroupId: 'med-group' },
          { id: 'med-2', label: 'Cardiomegalia', text: 'Aumento da área cardíaca.' },
          { id: 'med-3', label: 'Aorta Alongada', text: 'Aorta torácica alongada e ectasiada.' }
        ]
      },
      {
        id: 'campos-pleuropulmonares',
        title: 'CAMPOS PLEUROPULMONARES',
        options: [
          { id: 'pul-1', label: 'Transparentes', text: 'Campos pleuropulmonares com transparência preservada, sem consolidações focais.', default: true, exclusiveGroupId: 'pul-group' },
          { id: 'pul-2', label: 'Opacidade Intersticial', text: 'Opacidades intersticiais difusas.' },
          { id: 'pul-3', label: 'Consolidação Base D', text: 'Imagem hipotransparente heterogênea na base pulmonar direita.' }
        ]
      }
    ]
  },
  {
    id: 'rx-abdome-simples',
    name: 'RX Abdome Simples',
    modality: Modality.RX,
    techniqueText: 'Incidências em decúbito dorsal e ortostatismo.',
    sections: [
      {
        id: 'distribuicao-gasosa',
        title: 'DISTRIBUIÇÃO GASOSA',
        options: [
          { id: 'gas-1', label: 'Preservada', text: 'Distribuição gasosa intestinal preservada.', default: true, exclusiveGroupId: 'gas-group' },
          { id: 'gas-2', label: 'Distensão', text: 'Sinais de distensão gasosa de alças intestinais.' },
          { id: 'gas-3', label: 'Níveis', text: 'Presença de níveis hidroaéreos.' }
        ]
      },
      {
        id: 'partes-moles-abdome',
        title: 'PARTES MOLES',
        options: [
          { id: 'pm-abd-1', label: 'Psoas Visíveis', text: 'Linhas dos psoas visíveis. Oco pélvico sem alterações expressivas.', default: true },
          { id: 'pm-abd-2', label: 'Apagamento', text: 'Apagamento das linhas dos psoas.' }
        ]
      },
      {
        id: 'estrutura-ossea-abdome',
        title: 'ESTRUTURA ÓSSEA',
        options: [
          { id: 'sk-1', label: 'Preservada', text: 'Estruturas ósseas preservadas.', default: true },
          { id: 'sk-2', label: 'Osteófitos', text: 'Osteofitos marginais nos corpos vertebrais lombares.' }
        ]
      }
    ]
  },
  {
    id: 'rx-coluna-lombar-padrao',
    name: 'RX Coluna Lombar',
    modality: Modality.RX,
    techniqueText: 'Incidências em AP e Perfil.',
    sections: [
      {
        id: 'alinhamento-lombar',
        title: 'ALINHAMENTO E EIXO',
        options: [
          { id: 'alin-1', label: 'Preservado', text: 'Corpos vertebrais alinhados.', default: true },
          { id: 'alin-2', label: 'Escoliose Esq', text: 'Atitude escoliótica dorsal com convexidade à esquerda.' },
          { id: 'alin-3', label: 'Escoliose Dir', text: 'Atitude escoliótica dorsal com convexidade à direita.' }
        ]
      },
      {
        id: 'corpos-vertebrais-lombar',
        title: 'CORPOS VERTEBRAIS',
        options: [
          { id: 'corp-1', label: 'Altura Mantida', text: 'Corpos vertebrais de altura mantida.', default: true },
          { id: 'corp-2', label: 'Osteófitos', text: 'Corpos vertebrais de altura mantida, apresentando osteofitos marginais.' }
        ]
      },
      {
        id: 'elementos-posteriores-lombar',
        title: 'ELEMENTOS POSTERIORES',
        options: [
          { id: 'elem-1', label: 'Íntegros', text: 'Pedículos e demais elementos dos arcos posteriores íntegros. Articulações interapofisárias preservadas.', default: true },
          { id: 'elem-2', label: 'Artrose Facetária', text: 'Alterações degenerativas nas articulações interfacetárias de L4-L5 e L5-S1.' }
        ]
      },
      {
        id: 'espacos-discais-lombar',
        title: 'ESPAÇOS DISCAIS',
        options: [
          { id: 'disc-1', label: 'Mantidos', text: 'Espaços discais mantidos.', default: true },
          { id: 'disc-2', label: 'Redução L4-L5', text: 'Redução no espaço discal de L4-L5, associado a irregularidade e esclerose cortical nos platôs vertebrais correspondentes.' },
          { id: 'disc-3', label: 'Redução L5-S1', text: 'Redução no espaço discal de L5-S1, associado a irregularidade e esclerose cortical nos platôs vertebrais correspondentes.' }
        ]
      },
      {
        id: 'partes-moles-rx-lombar',
        title: 'PARTES MOLES',
        options: [
          { id: 'pm-rx-l-1', label: 'Sem Alterações', text: 'Partes moles paravertebrais sem alterações expressivas.', default: true }
        ]
      }
    ]
  },
  {
    id: 'rx-ombro-padrao',
    name: 'RX Ombro (Padrão)',
    modality: Modality.RX,
    techniqueText: 'Incidências AP (rotações) e perfil/axilar.',
    sections: [
      {
        id: 'articulacao-glenoumeral',
        title: 'ARTICULAÇÃO GLENOUMERAL',
        options: [
          { id: 'gh-1', label: 'Preservada', text: 'Espaço articular glenoumeral preservado.', default: true },
          { id: 'gh-2', label: 'Reduzida', text: 'Redução do espaço articular glenoumeral (artrose).' }
        ]
      },
      {
        id: 'cabeca-umeral',
        title: 'CABEÇA UMERAL',
        options: [
          { id: 'tub-1', label: 'Normal', text: 'Cabeça umeral com contornos regulares.', default: true },
          { id: 'tub-2', label: 'Síndrome Impacto', text: 'Irregularidade cortical no aspecto superior da grande tuberosidade umeral, podendo estar relacionada a síndrome de impacto.' }
        ]
      },
      {
        id: 'articulacao-acromioclavicular',
        title: 'ARTICULAÇÃO ACROMIOCLAVICULAR',
        options: [
          { id: 'ac-1', label: 'Normal', text: 'Articulação acromioclavicular alinhada.', default: true },
          { id: 'ac-2', label: 'Artrose', text: 'Discretas alterações degenerativas na articulação acromioclavicular.' }
        ]
      },
      {
        id: 'fraturas-ombro',
        title: 'FRATURAS',
        options: [
          { id: 'frat-1', label: 'Ausente', text: 'Não há evidência de fraturas desalinhadas.', default: true }
        ]
      },
      {
        id: 'partes-moles-ombro',
        title: 'PARTES MOLES',
        options: [
          { id: 'mol-1', label: 'Sem Alterações', text: 'Partes moles sem alterações expressivas.', default: true }
        ]
      }
    ]
  },
  {
    id: 'rx-seios-da-face-padrao',
    name: 'RX Seios da Face',
    modality: Modality.RX,
    techniqueText: 'Incidências fronto-naso e mento-naso.',
    sections: [
      {
        id: 'aeracao-seios-face',
        title: 'AERAÇÃO',
        options: [
          { id: 'trans-1', label: 'Normoaerados', text: 'Seios da face normoaerados.', default: true },
          { id: 'trans-2', label: 'Velamento Maxilar', text: 'Velamento do seio maxilar.' },
          { id: 'trans-3', label: 'Nível Líquido', text: 'Nível líquido no seio maxilar.' }
        ]
      },
      {
        id: 'estruturas-osseas-seios-face',
        title: 'ESTRUTURAS ÓSSEAS',
        options: [
          { id: 'est-1', label: 'Preservadas', text: 'Estrutura óssea perissinusal preservada.', default: true },
          { id: 'est-2', label: 'Desvio Septo', text: 'Septo nasal discretamente desviado para a direita.' },
          { id: 'est-3', label: 'Dentes', text: 'Ausência de alguns elementos dentários.' }
        ]
      }
    ]
  },
  {
    id: 'rx-coluna-cervical-padrao',
    name: 'RX Coluna Cervical (Padrão)',
    modality: Modality.RX,
    techniqueText: 'Incidências em AP, Perfil e Oblíquas.',
    sections: [
      {
        id: 'alinhamento-cervical',
        title: 'ALINHAMENTO',
        options: [
          { id: 'alin-cerv-1', label: 'Preservado', text: 'Curva fisiológica preservada. Corpos vertebrais alinhados.', default: true },
          { id: 'alin-cerv-2', label: 'Retificação', text: 'Retificação da lordose cervical (espasmo muscular?).' }
        ]
      },
      {
        id: 'corpos-vertebrais-cervical',
        title: 'CORPOS VERTEBRAIS',
        options: [
          { id: 'corp-cerv-1', label: 'Altura Mantida', text: 'Corpos vertebrais com altura mantida.', default: true },
          { id: 'corp-cerv-2', label: 'Osteófitos', text: 'Osteófitos marginais incipientes.' }
        ]
      },
      {
        id: 'espacos-discais-cervical',
        title: 'ESPAÇOS DISCAIS',
        options: [
          { id: 'disc-cerv-1', label: 'Mantidos', text: 'Espaços discais mantidos.', default: true },
          { id: 'disc-cerv-2', label: 'Redução C5-C6', text: 'Redução do espaço discal C5-C6.' }
        ]
      }
    ]
  },
  {
    id: 'rx-joelho-padrao',
    name: 'RX Joelho (Padrão)',
    modality: Modality.RX,
    techniqueText: 'Incidências AP, Perfil e Axial de patela.',
    sections: [
      {
        id: 'espaco-articular-joelho',
        title: 'ESPAÇO ARTICULAR',
        options: [
          { id: 'ea-joelho-1', label: 'Preservado', text: 'Espaço articular femorotibial e patelofemoral preservados.', default: true },
          { id: 'ea-joelho-2', label: 'Redução Medial', text: 'Redução do espaço articular femorotibial medial.' }
        ]
      },
      {
        id: 'osso-joelho',
        title: 'ESTRUTURAS ÓSSEAS',
        options: [
          { id: 'osso-joelho-1', label: 'Normal', text: 'Estruturas ósseas com densidade e contornos normais.', default: true },
          { id: 'osso-joelho-2', label: 'Osteófitos', text: 'Osteófitos marginais tibiais e femorais.' }
        ]
      }
    ]
  },
  {
    id: 'rx-quadril-padrao',
    name: 'RX Quadril (Padrão)',
    modality: Modality.RX,
    techniqueText: 'Incidência AP da bacia.',
    sections: [
      {
        id: 'espaco-articular-quadril',
        title: 'ESPAÇO ARTICULAR',
        options: [
          { id: 'ea-quadril-1', label: 'Preservado', text: 'Espaço articular coxofemoral preservado.', default: true },
          { id: 'ea-quadril-2', label: 'Redução Bilateral', text: 'Redução simétrica do espaço articular coxofemoral bilateral (coxartrose).' }
        ]
      },
      {
        id: 'osso-quadril',
        title: 'ESTRUTURAS ÓSSEAS',
        options: [
          { id: 'osso-quadril-1', label: 'Normal', text: 'Estruturas ósseas pélvicas e femorais com densidade e contornos normais.', default: true },
          { id: 'osso-quadril-2', label: 'Cisto Subcondral', text: 'Cisto subcondral na cabeça femoral direita.' }
        ]
      }
    ]
  },
  {
    id: 'rx-tecidos-moles',
    name: 'RX Partes Moles',
    modality: Modality.RX,
    techniqueText: 'Incidências específicas da região de interesse.',
    sections: [
      {
        id: 'tecidos-moles-geral',
        title: 'TECIDOS MOLES',
        options: [
          { id: 'tm-geral-1', label: 'Normal', text: 'Planos musculares e subcutâneos preservados. Ausência de coleções ou corpos estranhos radiopacos.', default: true },
          { id: 'tm-geral-2', label: 'Edema', text: 'Aumento de volume dos tecidos moles (edema).' }
        ]
      }
    ]
  },

  // =================================================================
  // US Templates
  // =================================================================
  {
    id: 'us-abdomen-total',
    name: 'US Abdome Total',
    modality: Modality.US,
    techniqueText: 'Exame realizado com transdutor convexo multifrequencial.',
    sections: [
      {
        id: 'figado',
        title: 'FÍGADO',
        options: [
          { id: 'fig-1', label: 'Normal', text: 'Fígado com dimensões, contornos e ecotextura preservados. Ausência de lesões focais.', default: true },
          { id: 'fig-2', label: 'Esteatose Leve', text: 'Fígado com aumento difuso da ecogenicidade, sugerindo esteatose hepática grau I.' },
          { id: 'fig-3', label: 'Esteatose Moderada', text: 'Fígado com aumento moderado da ecogenicidade e atenuação sonora posterior, sugerindo esteatose hepática grau II.' }
        ]
      },
      {
        id: 'vesicula',
        title: 'VESÍCULA BILIAR',
        options: [
          { id: 'ves-1', label: 'Normal', text: 'Vesícula biliar distendida, com paredes finas e conteúdo anecóico.', default: true },
          { id: 'ves-2', label: 'Colelitíase', text: 'Vesícula biliar contendo imagens hiperecogênicas móveis produtoras de sombra acústica (cálculos).' },
          { id: 'ves-3', label: 'Colecistectomia', text: 'Vesícula biliar não visibilizada (status pós-cirúrgico).' }
        ]
      },
      {
        id: 'rins',
        title: 'RINS',
        options: [
          { id: 'rin-1', label: 'Normais', text: 'Rins tópicos, com dimensões e espessura do parênquima preservadas. Ausência de hidronefrose ou cálculos macroscópicos.', default: true },
          { id: 'rin-2', label: 'Cisto Cortical', text: 'Imagem anecóica, cística, cortical simples no rim direito.' },
          { id: 'rin-3', label: 'Microlitíase', text: 'Imagens puntiformes hiperecogênicas nos cálices renais, sem sombra acústica definida, sugerindo microlitíase.' }
        ]
      }
    ]
  },
  {
    id: 'us-parede-abdominal',
    name: 'US Parede Abdominal',
    modality: Modality.US,
    techniqueText: 'Exame realizado com transdutor linear de alta frequência. Paciente em repouso e sob manobra de Valsalva.',
    sections: [
      {
        id: 'pele-subcutaneo',
        title: 'PELE E SUBCUTÂNEO',
        options: [
          { id: 'pele-1', label: 'Normal', text: 'Derme e tela subcutânea sem alterações.', default: true },
          { id: 'pele-2', label: 'Lipoma', text: 'Imagem nodular hiperecogênica, ovalada e bem delimitada no plano subcutâneo, sugestiva de lipoma.' },
          { id: 'pele-3', label: 'Coleção FIE', text: 'Imagem hipoecóica, de limites parcialmente definidos, localizada no tecido subcutâneo da fossa ilíaca esquerda com pertuito algo irregular à superfície cutânea em contiguidade.' }
        ]
      },
      {
        id: 'musculatura',
        title: 'MUSCULATURA E LINHA ALBA',
        options: [
          { id: 'musc-1', label: 'Normal', text: 'Músculos reto abdominais e linha Alba com aspecto anatômico. Ausência de processos expansivos e coleções.', default: true },
          { id: 'musc-2', label: 'Diástase (3.1cm)', text: 'Diastase de até 3,1cm entre os ventres musculares do reto abdominal notadamente no mesogástrio.' },
          { id: 'musc-3', label: 'Diástase Geral', text: 'Afastamento dos bordos mediais dos músculos retos abdominais (diástase dos retos).' }
        ]
      },
      {
        id: 'regiao-umbilical',
        title: 'REGIÃO UMBILICAL',
        options: [
            { id: 'umb-1', label: 'Sem Hérnia', text: 'Região umbilical livre.', default: true },
            { id: 'umb-2', label: 'Hérnia (1.1cm)', text: 'Sinais de hérnia na região umbilical com anel herniário de 1,1 cm com conteúdo gorduroso, redutível durante o exame.' },
            { id: 'umb-3', label: 'Hérnia (Geral)', text: 'Observa-se protrusão de alças intestinas em região umbilical, mais evidente durante de Valsalva, sugestivo de hérnia.' }
        ]
      },
      {
        id: 'inguinal',
        title: 'REGIÕES INGUINAIS',
        options: [
          { id: 'ing-1', label: 'Sem Hérnia', text: 'Não há sinais de hérnia inguinal bilateralmente. Ausência de protrusão de conteúdo abdominal na projeção do canal inguinal durante a manobra de Valsalva.', default: true },
          { id: 'ing-2', label: 'Hérnia Dir.', text: 'Observa-se protrusão de conteúdo abdominal na projeção do canal inguinal durante a manobra de Valsalva caracterizando hérnia inguinal à direita.' },
          { id: 'ing-3', label: 'Hérnia Esq.', text: 'Observa-se protrusão de conteúdo abdominal na projeção do canal inguinal durante a manobra de Valsalva caracterizando hérnia inguinal à esquerda.' }
        ]
      }
    ]
  },
  {
    id: 'us-transvaginal',
    name: 'US Transvaginal',
    modality: Modality.US,
    techniqueText: 'Exame realizado via endovaginal com transdutor multifrequencial.',
    sections: [
      {
        id: 'utero',
        title: 'ÚTERO E ENDOMÉTRIO',
        options: [
          { id: 'ut-1', label: 'Útero Normal', text: 'Útero em AVF, de contornos regulares, textura homogênea e dimensões preservadas.', default: true },
          { id: 'ut-2', label: 'Adenomiose', text: 'Útero com textura heterogênea, apresentando áreas hipoecoicas, de limites mal definidos, por vezes associado a focos císticos de permeio, podendo corresponder a adenomiose.' },
          { id: 'ut-3', label: 'Leiomioma', text: 'Nódulo hipoecóico, circunscrito, de aspecto miometrial (leiomioma).' },
          { id: 'endo-1', label: 'Endométrio Normal', text: 'Endométrio centrado, homogêneo e com espessura preservada para a fase do ciclo.', default: true },
          { id: 'colo-1', label: 'Colo Normal', text: 'Colo uterino de aspecto normal.', default: true }
        ]
      },
      {
        id: 'ovarios',
        title: 'OVÁRIOS E ANEXOS',
        options: [
          { id: 'ov-1', label: 'Normais', text: 'Ovários direito e esquerdo de contornos regulares, textura e dimensões preservadas. Ausência de lesões sólidas ou císticas nas regiões anexiais.', default: true },
          { id: 'ov-2', label: 'Cisto Simples Dir.', text: 'Ovário direito apresentando imagem anecóica de paredes finas (cisto simples).' },
          { id: 'ov-3', label: 'Cisto Simples Esq.', text: 'Ovário esquerdo apresentando imagem anecóica de paredes finas (cisto simples).' },
          { id: 'ov-4', label: 'Não Visualizados', text: 'Ovários não visualizados (interposição gasosa / status pós-cirúrgico?).' }
        ]
      },
      {
        id: 'liquido',
        title: 'FUNDO DE SACO',
        options: [
          { id: 'liq-1', label: 'Ausente', text: 'Ausência de líquido livre na pelve.', default: true },
          { id: 'liq-2', label: 'Discreto', text: 'Discreta lâmina de líquido livre no fundo de saco posterior (Douglas).' }
        ]
      }
    ]
  },
  {
    id: 'us-tireoide-padrao',
    name: 'US Tireoide (Padrão)',
    modality: Modality.US,
    techniqueText: 'Exame realizado com transdutor linear de alta frequência.',
    sections: [
      {
        id: 'lobos-tireoidianos',
        title: 'LOBOS TIREOIDIANOS',
        options: [
          { id: 'lt-1', label: 'Normais', text: 'Lobos tireoidianos com dimensões, contornos e ecotextura preservados.', default: true },
          { id: 'lt-2', label: 'Nódulo D', text: 'Nódulo sólido, hipoecóico, com microcalcificações no lobo direito.' },
          { id: 'lt-3', label: 'Nódulo E', text: 'Nódulo cístico no lobo esquerdo.' }
        ]
      },
      {
        id: 'istmo-tireoide',
        title: 'ISTMO',
        options: [
          { id: 'ist-1', label: 'Normal', text: 'Istmo tireoidiano com espessura normal.', default: true }
        ]
      },
      {
        id: 'linfonodos-cervical',
        title: 'LINFONODOS CERVICAIS',
        options: [
          { id: 'lnc-1', label: 'Ausentes', text: 'Ausência de linfonodomegalias cervicais suspeitas.', default: true }
        ]
      }
    ]
  },
  {
    id: 'us-mamas-bilateral',
    name: 'US Mamas (Bilateral)',
    modality: Modality.US,
    techniqueText: 'Exame realizado com transdutor linear de alta frequência. Paciente em decúbito dorsal.',
    sections: [
      {
        id: 'mama-direita',
        title: 'MAMA DIREITA',
        options: [
          { id: 'md-1', label: 'Normal', text: 'Padrão fibroglandular normal. Ausência de nódulos ou cistos.', default: true },
          { id: 'md-2', label: 'Cisto', text: 'Cisto simples com contornos regulares, medindo [...] mm.' },
          { id: 'md-3', label: 'Nódulo BIRADS 4', text: 'Nódulo sólido, hipoecóico, espiculado, medindo [...] mm (BIRADS 4).' }
        ]
      },
      {
        id: 'mama-esquerda',
        title: 'MAMA ESQUERDA',
        options: [
          { id: 'me-1', label: 'Normal', text: 'Padrão fibroglandular normal. Ausência de nódulos ou cistos.', default: true },
          { id: 'me-2', label: 'Nódulo BIRADS 3', text: 'Nódulo sólido, ovalado, com halo ecogênico, medindo [...] mm (BIRADS 3).' }
        ]
      },
      {
        id: 'axilas',
        title: 'AXILAS',
        options: [
          { id: 'ax-1', label: 'Normais', text: 'Regiões axilares sem linfonodomegalias suspeitas.', default: true }
        ]
      }
    ]
  },
  {
    id: 'us-doppler-carotidas',
    name: 'US Doppler Carótidas',
    modality: Modality.US,
    techniqueText: 'Exame realizado com transdutor linear de alta frequência e modo Doppler colorido.',
    sections: [
      {
        id: 'carotida-direita',
        title: 'CARÓTIDA DIREITA',
        options: [
          { id: 'cd-1', label: 'Normal', text: 'Artéria carótida comum, interna e externa com trajeto e calibres normais. Fluxos bidirecionais preservados. Ausência de placas.', default: true },
          { id: 'cd-2', label: 'Placa S/ Estenose', text: 'Placa ateromatosa não estenosante no bulbo carotídeo.' },
          { id: 'cd-3', label: 'Estenose Moderada', text: 'Estenose de 50-69% no bulbo carotídeo.' }
        ]
      },
      {
        id: 'carotida-esquerda',
        title: 'CARÓTIDA ESQUERDA',
        options: [
          { id: 'ce-1', label: 'Normal', text: 'Artéria carótida comum, interna e externa com trajeto e calibres normais. Fluxos bidirecionais preservados. Ausência de placas.', default: true }
        ]
      }
    ]
  },
  {
    id: 'us-prostata-vias-urinarias',
    name: 'US Próstata e Vias Urinárias',
    modality: Modality.US,
    techniqueText: 'Exame realizado via abdominal com transdutor convexo. Bexiga em boa repleção.',
    sections: [
      {
        id: 'prostata',
        title: 'PRÓSTATA',
        options: [
          { id: 'pros-1', label: 'Normal', text: 'Próstata com dimensões e ecotextura homogêneas. Não há nódulos suspeitos.', default: true },
          { id: 'pros-2', label: 'Aumentada', text: 'Próstata aumentada de volume, com ecotextura heterogênea (HPB).' }
        ]
      },
      {
        id: 'bexiga',
        title: 'BEXIGA',
        options: [
          { id: 'bex-1', label: 'Normal', text: 'Bexiga com paredes finas e regulares, conteúdo anecóico. Resíduo pós-miccional < 50ml.', default: true }
        ]
      },
      {
        id: 'rins-us-vu',
        title: 'RINS',
        options: [
          { id: 'rins-vu-1', label: 'Normais', text: 'Rins tópicos, dimensões e parênquima normais. Ausência de cálculos ou dilatação.', default: true },
          { id: 'rins-vu-2', label: 'Cálculo Rim D', text: 'Cálculo de [...] mm no rim direito.' }
        ]
      }
    ]
  },


  // =================================================================
  // TC Templates
  // =================================================================
  {
    id: 'tc-cranio-sc',
    name: 'TC Crânio (Sem Contraste)',
    modality: Modality.TC,
    techniqueText: 'Realizada aquisição helicoidal em aparelho multidetector, seguida de reformatações multiplanares e tridimensionais, sem a administração do meio de contraste venoso.',
    sections: [
      {
        id: 'parenquima-tc-cranio',
        title: 'PARÊNQUIMA ENCEFÁLICO',
        options: [
          { id: 'par-tc-1', label: 'Normal', text: 'Ausência de coleções extra-axiais. Parênquima encefálico com coeficientes de atenuação normais.', default: true },
          { id: 'par-tc-2', label: 'Hemorragia', text: 'Coleção espontaneamente hiperdensa em ... (hemorragia).' },
          { id: 'par-tc-3', label: 'Hipodensidade', text: 'Área de hipodensidade com apagamento de sulcos corticais no território da artéria ... (isquemia).' }
        ]
      },
      {
        id: 'ventriculos-tc-cranio',
        title: 'SISTEMA VENTRICULAR E CISTERNAS',
        options: [
          { id: 'vent-tc-1', label: 'Normal', text: 'Sistema ventricular com morfologia e dimensões normais. Cisternas da base livres.', default: true },
          { id: 'vent-tc-2', label: 'Dilatação', text: 'Dilatação do sistema ventricular supratentorial.' }
        ]
      },
      {
        id: 'calota-tc-cranio',
        title: 'ESTRUTURAS ÓSSEAS E PARTES MOLES',
        options: [
          { id: 'cal-tc-1', label: 'Normal', text: 'Calota craniana e partes moles sem alterações.', default: true },
          { id: 'cal-tc-2', label: 'Fratura', text: 'Solução de continuidade na tábua óssea do osso ... (fratura).' }
        ]
      }
    ]
  },
  {
    id: 'tc-torax-geral',
    name: 'TC Tórax (Geral)',
    modality: Modality.TC,
    techniqueText: 'Realizada aquisição helicoidal em aparelho multidetector, seguida de reformatações multiplanares e tridimensionais, sem a administração do meio de contraste venoso.',
    sections: [
      {
        id: 'parenquima-tc-torax',
        title: 'PARÊNQUIMA PULMONAR',
        options: [
          { id: 'par-1', label: 'Normal', text: 'Parênquima pulmonar com valores de atenuação dentro dos limites da normalidade.', default: true },
          { id: 'par-2', label: 'Hipoventilação', text: 'Discretas opacidades em vidro fosco nas corticalidades posteriores, relacionadas a hipoventilação/decúbito.' },
          { id: 'par-3', label: 'Enfisema', text: 'Sinais de enfisema centrolobular difuso e parasseptal.' },
          { id: 'par-4', label: 'Nódulo Residual', text: 'Nódulo cálcico residual no lobo superior direito/esquerdo.' },
          { id: 'par-5', label: 'Micronódulos', text: 'Diminutas opacidades nodulares não cálcicas esparsas, inespecíficas.' },
          { id: 'par-6', label: 'Vidro Fosco', text: 'Opacidades em vidro fosco esparsas, podendo sugerir processo inflamatório/viral.' },
          { id: 'par-7', label: 'Fibrose', text: 'Opacidades reticulares, espessamento septal e bronquiolectasias de tração (Fibrose).' },
          { id: 'par-8', label: 'Árvore em Broto', text: 'Opacidades centrolobulares ramificadas (árvore em brotamento), sugerindo processo infeccioso bronquiolar.' },
          { id: 'par-9', label: 'Mosaico', text: 'Áreas geográficas de redução da atenuação (perfusão em mosaico).' },
          { id: 'par-10', label: 'Miliar', text: 'Incontáveis pequenos nódulos de distribuição randômica (miliar) difusos, sugerindo processo infeccioso (TB/Histoplasmose).' }
        ]
      },
      {
        id: 'vias-aereas-tc-torax',
        title: 'VIAS AÉREAS',
        options: [
          { id: 'va-1', label: 'Normais', text: 'Traqueia e brônquios-fonte de curso e calibre normais. Ausência de bronquiectasias.', default: true },
          { id: 'va-2', label: 'Espessamento', text: 'Espessamento difuso das paredes brônquicas (broncopatia).' },
          { id: 'va-3', label: 'Impactação', text: 'Focos de impactação mucoide em brônquios distais.' },
          { id: 'va-4', label: 'Divertículo', text: 'Imagem alongada de conteúdo aéreo na parede posterior da traqueia (divertículo).' }
        ]
      },
      {
        id: 'pleura-tc-torax',
        title: 'PLEURA',
        options: [
          { id: 'pl-1', label: 'Livre', text: 'Ausência de derrame pleural.', default: true },
          { id: 'pl-2', label: 'Espessamento Apical', text: 'Irregularidades da interface pleuroparenquimatosa nas regiões apicais (sequelar).' },
          { id: 'pl-3', label: 'Derrame Bilateral', text: 'Derrame pleural laminar/moderado bilateral.' }
        ]
      },
      {
        id: 'mediastino-hilos-tc-torax',
        title: 'MEDIASTINO E HILOS',
        options: [
          { id: 'med-1', label: 'Normais', text: 'Ausência de linfonodomegalias mediastinais e hilares.', default: true },
          { id: 'med-2', label: 'Linfonodos Calc.', text: 'Linfonodos calcificados hilares e mediastinais (residuais).' },
          { id: 'med-3', label: 'Linfonodomegalia', text: 'Linfonodomegalias em cadeias paratraqueais e subcarinal.' },
          { id: 'med-4', label: 'Timo', text: 'Tecido triangular no mediastino anterior (remanescente tímico).' }
        ]
      },
      {
        id: 'coracao-grandes-vasos-tc-torax',
        title: 'CORAÇÃO E GRANDES VASOS',
        options: [
          { id: 'cv-1', label: 'Normais', text: 'Coração de volume normal. Aorta e artérias pulmonares de calibre preservado.', default: true },
          { id: 'cv-2', label: 'Ateromatose', text: 'Calcificações parietais na aorta e artérias coronárias.' },
          { id: 'cv-3', label: 'Subclávia Aberrante', text: 'Artéria subclávia direita aberrante (lusória) com trajeto retroesofágico.' },
          { id: 'cv-4', label: 'Sequestro', text: 'Segmento pulmonar anômalo com suprimento arterial sistêmico (Sequestro Intralobar).' }
        ]
      },
      {
        id: 'arcabouco-osseo-torax',
        title: 'ARCABOUÇO ÓSSEO',
        options: [
          { id: 'oss-1', label: 'Sem Implantes', text: 'Arcabouço ósseo sem sinais de implantes secundários ao método.', default: true }
        ]
      }
    ]
  },
  {
    id: 'tc-torax-covid-19',
    name: 'TC Tórax (COVID-19)',
    modality: Modality.TC,
    techniqueText: 'Tomografia multislice, sem a administração do meio de contraste intravenoso. Contexto clínico: Suspeita de pneumonia viral (covid-19).',
    sections: [
      {
        id: 'parenquima-pulmonar-covid',
        title: 'PARÊNQUIMA PULMONAR',
        options: [
          { id: 'ppc-1', label: 'Atenuação Preservada', text: 'Parênquima com atenuação preservada.', default: true },
          { id: 'ppc-2', label: 'Vidro Fosco Esparso', text: 'Opacidades com atenuação em vidro fosco esparsas pelos pulmões, algumas com morfologia arredondada, predominantemente periféricas.' },
          { id: 'ppc-3', label: 'Vidro Fosco + Consolidação', text: 'Opacidades com atenuação em vidro fosco e pequenos focos de consolidação esparsos pelos pulmões, predominantemente periféricas.' }
        ]
      },
      {
        id: 'vias-aereas-covid',
        title: 'VIAS AÉREAS',
        options: [
          { id: 'vac-1', label: 'Paredes Normais', text: 'Traqueia e árvore traqueobrônquica: paredes de espessura normal.', default: true }
        ]
      },
      {
        id: 'espacos-pleurais-covid',
        title: 'ESPAÇOS PLEURAIS',
        options: [
          { id: 'epc-1', label: 'Sem Derrame', text: 'Não há derrame pleural ou pneumotórax.', default: true }
        ]
      },
      {
        id: 'mediastino-covid',
        title: 'MEDIASTINO',
        options: [
          { id: 'medc-1', label: 'Sem Linfonodomegalias', text: 'Mediastino: ausência de linfonodomegalias.', default: true }
        ]
      },
      {
        id: 'vasos-covid',
        title: 'VASOS',
        options: [
          { id: 'vasc-c-1', label: 'Calibre Normal', text: 'Vasos: aorta e tronco pulmonar de calibre normal.', default: true }
        ]
      },
      {
        id: 'ossos-covid',
        title: 'ESTRUTURAS ÓSSEAS E PARTES MOLES',
        options: [
          { id: 'ossc-1', label: 'Sem Particularidades', text: 'Partes moles e estruturas ósseas: sem particularidades ao método.', default: true }
        ]
      },
      {
        id: 'transicao-toracoabdominal-covid',
        title: 'TRANSIÇÃO TORACOABDOMINAL',
        options: [
          { id: 'ttc-1', label: 'Sem Alterações', text: 'Transição toracoabdominal: sem alterações significativas.', default: true }
        ]
      },
      {
        id: 'impressao-covid',
        title: 'IMPRESSÃO DIAGNÓSTICA',
        options: [
          { id: 'imp-c-1', label: 'Exame Normal', text: 'Exame sem alterações significativas. Obs.: A tomografia de tórax pode não apresentar alterações, principalmente nas primeiras 48h após início dos sintomas de infecção viral.', exclusiveGroupId: 'impressao-covid-group', default: true },
          { id: 'imp-c-2', label: 'Pneumonia Viral', text: 'Alterações pulmonares bilaterais de aspecto inflamatório agudo, acometendo [...]% do parênquima pulmonar. Considerar a possibilidade de pneumonia viral.', exclusiveGroupId: 'impressao-covid-group' },
          { id: 'imp-c-3', label: 'Achados Não COVID', text: 'Os achados tomográficos descritos não são sugestivos de pneumonia viral. [Descrever PNM padrão bacteriana, tuberculose, traqueobronquite, congestão, etc]', exclusiveGroupId: 'impressao-covid-group' }
        ]
      }
    ]
  },
  {
    id: 'tc-torax-rastreio',
    name: 'TC Tórax (Rastreio)',
    modality: Modality.TC,
    techniqueText: 'Imagens obtidas em equipamento com controle automático de exposição à radiação, sem uso de contraste. Indicação clínica: Rastreamento / Suspeita de pneumonia viral / COVID-19.',
    sections: [
      {
        id: 'achados-principais-rastreio',
        title: 'ACHADOS PRINCIPAIS',
        options: [
          { id: 'apr-1', label: 'Área de Consolidação Lobar', text: 'Área de consolidação lobar / subsegmentar...' },
          { id: 'apr-2', label: 'Nódulos Árvore em Brotamento', text: 'Nódulos centrolobulares agrupados e ramificados (padrão de ‘árvore em brotamento’)...' },
          { id: 'apr-3', label: 'Lesão Cavitária', text: 'Lesão cavitária...' },
          { id: 'apr-4', label: 'Espessamento Septos', text: 'Áreas de espessamento de septos interlobulares...' }
        ]
      },
      {
        id: 'achados-secundarios-rastreio',
        title: 'ACHADOS SECUNDÁRIOS',
        options: [
          { id: 'asr-1', label: 'Traqueia e Brônquios Normais', text: 'Traqueia e brônquios principais sem anormalidades.', default: true },
          { id: 'asr-2', label: 'Sem Linfonodomegalias', text: 'Não há evidência de linfonodomegalias.', default: true },
          { id: 'asr-3', label: 'Sem Derrame', text: 'Ausência de derrame pleural ou pericárdico.', default: true },
          { id: 'asr-4', label: 'Aorta e TEP Normais', text: 'Aorta e tronco arterial pulmonar com calibre normal.', default: true }
        ]
      },
      {
        id: 'impressao-rastreio',
        title: 'IMPRESSÃO',
        options: [
          { id: 'impr-1', label: 'Padrão Atípico COVID', text: 'Padrão atípico para pneumonia pela COVID-19.', exclusiveGroupId: 'impressao-rastreio-group', default: true },
          { id: 'impr-2', label: 'Achados Incomuns COVID', text: 'Conjunto de achados pulmonares atípicos ou pouco comumente relacionados à pneumonia pela COVID-19. Sugerimos avaliar outras possibilidades no diagnóstico diferencial, como...', exclusiveGroupId: 'impressao-rastreio-group' }
        ]
      }
    ]
  },
  {
    id: 'tc-torax-covid-detalhado',
    name: 'TC Tórax (COVID Detalhado)',
    modality: Modality.TC,
    techniqueText: 'Imagens obtidas em equipamento com controle automático de exposição à radiação, sem uso de contraste. Indicação clínica: Rastreamento / Suspeita de pneumonia viral / COVID-19.',
    sections: [
      {
        id: 'achados-principais-covid-detalhado',
        title: 'ACHADOS PRINCIPAIS',
        options: [
          { id: 'apcd-1', label: 'Vidro Fosco Multifocal', text: '(I) Opacidades em vidro fosco multifocais / difusas / centrais / unilaterais...' },
          { id: 'apcd-2', label: 'Vidro Fosco + Consolidação', text: '(II) Opacidades em vidro fosco multifocais / difusas / centrais / unilaterais..., associadas a focos e áreas de consolidação...' },
          { id: 'apcd-3', label: 'Comprometimento <25%', text: 'Comprometimento estimado dos pulmões menor que 25% (leve).', exclusiveGroupId: 'comprometimento-group' },
          { id: 'apcd-4', label: 'Comprometimento 25-50%', text: 'Comprometimento estimado dos pulmões entre 25 e 50% (moderado).', exclusiveGroupId: 'comprometimento-group' },
          { id: 'apcd-5', label: 'Comprometimento >50%', text: 'Comprometimento estimado dos pulmões acima de 50% (extenso).', exclusiveGroupId: 'comprometimento-group' }
        ]
      },
      {
        id: 'achados-secundarios-covid-detalhado',
        title: 'ACHADOS SECUNDÁRIOS',
        options: [
          { id: 'ascd-1', label: 'Traqueia e Brônquios Normais', text: 'Traqueia e brônquios principais sem anormalidades.', default: true },
          { id: 'ascd-2', label: 'Sem Linfonodomegalias', text: 'Não há evidência de linfonodomegalias.', default: true },
          { id: 'ascd-3', label: 'Sem Derrame', text: 'Ausência de derrame pleural ou pericárdico.', default: true },
          { id: 'ascd-4', label: 'Aorta e TEP Normais', text: 'Aorta e tronco arterial pulmonar com calibre normal.', default: true }
        ]
      },
      {
        id: 'impressao-covid-detalhado',
        title: 'IMPRESSÃO',
        options: [
          { id: 'impcd-1', label: 'Padrão Indeterminado', text: 'Padrão indeterminado para pneumonia relacionada a COVID-19.', exclusiveGroupId: 'impressao-covid-detalhado-group', default: true },
          { id: 'impcd-2', label: 'Conjunto Inespecífico', text: 'Conjunto inespecífico de achados pulmonares, que pode representar alterações de natureza inflamatória / infecciosa, inclusive pneumonia pela COVID-19. Necessária correlação clínica.', exclusiveGroupId: 'impressao-covid-detalhado-group' }
        ]
      }
    ]
  },
  {
    id: 'tc-torax-exame-normal',
    name: 'TC Tórax (Exame Normal)',
    modality: Modality.TC,
    techniqueText: 'Imagens obtidas em equipamento com controle automático de exposição à radiação, sem uso de contraste. Indicação clínica: Rastreamento / Suspeita de pneumonia viral / COVID-19.',
    sections: [
      {
        id: 'achados-principais-normal',
        title: 'ACHADOS PRINCIPAIS',
        options: [
          { id: 'apn-1', label: 'Normal', text: 'Não há evidências de consolidações parenquimatosas, áreas de opacificação em vidro fosco ou nódulos suspeitos.', default: true },
        ]
      },
      {
        id: 'achados-secundarios-normal',
        title: 'ACHADOS SECUNDÁRIOS',
        options: [
          { id: 'asn-1', label: 'Traqueia e Brônquios Normais', text: 'Traqueia e brônquios principais sem anormalidades.', default: true },
          { id: 'asn-2', label: 'Sem Linfonodomegalias', text: 'Não há evidência de linfonodomegalias.', default: true },
          { id: 'asn-3', label: 'Sem Derrame', text: 'Ausência de derrame pleural ou pericárdico.', default: true },
          { id: 'asn-4', label: 'Aorta e TEP Normais', text: 'Aorta e tronco arterial pulmonar com calibre normal.', default: true }
        ]
      },
      {
        id: 'impressao-normal',
        title: 'IMPRESSÃO',
        options: [
          { id: 'impn-1', label: 'Não há pneumonia aguda', text: 'Não há evidências de pneumonia aguda.', default: true },
        ]
      },
      {
        id: 'nota-normal',
        title: 'NOTA',
        options: [
          { id: 'notan-1', label: 'Nota COVID', text: 'Nota: nas fases inciais da COVID-19 os exames tomográficos podem ser negativos, principalmente nas primeiras 48 horas dos sintomas.', default: true },
        ]
      }
    ]
  },
  {
    id: 'tc-torax-padrao-tipico-covid',
    name: 'TC Tórax (Padrão Típico COVID)',
    modality: Modality.TC,
    techniqueText: 'Imagens obtidas em equipamento com controle automático de exposição à radiação, sem uso de contraste. Indicação clínica: Rastreamento / Suspeita de pneumonia viral / COVID-19.',
    sections: [
      {
        id: 'achados-principais-tipico-covid',
        title: 'ACHADOS PRINCIPAIS',
        options: [
          { id: 'aptc-1', label: 'Vidro Fosco Bilateral (Mosaico)', text: '(I) Opacidades em vidro fosco bilaterais, de distribuição multilobar e predominantemente periférica, por vezes de aspecto arredondado, algumas permeadas por áreas de espessamento septal (padrão de pavimentação em mosaico).' },
          { id: 'aptc-2', label: 'Vidro Fosco Bilateral (Halo Invertido)', text: '(II) Opacidades em vidro fosco bilaterais, de distribuição multilobar e predominantemente periférica, por vezes de aspecto arredondado, algumas permeadas por áreas de espessamento septal (padrão de pavimentação em mosaico) e outras circundadas por áreas anelares de consolidação (sinal do halo invertido).' },
          { id: 'aptc-3', label: 'Vidro Fosco + Consolidação', text: '(III) Opacidades em vidro fosco bilaterais, de distribuição multilobar e predominantemente periférica, por vezes de aspecto arredondado, algumas permeadas por áreas de espessamento septal (padrão de pavimentação em mosaico) e outras circundadas por áreas anelares de consolidação (sinal do halo invertido), associadas a focos e áreas de consolidação, principalmente...' },
          { id: 'aptc-4', label: 'Comprometimento <25%', text: 'Comprometimento estimado dos pulmões menor que 25% (leve).', exclusiveGroupId: 'comprometimento-tipico-group' },
          { id: 'aptc-5', label: 'Comprometimento 25-50%', text: 'Comprometimento estimado dos pulmões entre 25 e 50% (moderado).', exclusiveGroupId: 'comprometimento-tipico-group' },
          { id: 'aptc-6', label: 'Comprometimento >50%', text: 'Comprometimento estimado dos pulmões acima de 50% (extenso).', exclusiveGroupId: 'comprometimento-tipico-group' }
        ]
      },
      {
        id: 'achados-secundarios-tipico-covid',
        title: 'ACHADOS SECUNDÁRIOS',
        options: [
          { id: 'astc-1', label: 'Traqueia e Brônquios Normais', text: 'Traqueia e brônquios principais sem anormalidades.', default: true },
          { id: 'astc-2', label: 'Sem Linfonodomegalias', text: 'Não há evidência de linfonodomegalias.', default: true },
          { id: 'astc-3', label: 'Sem Derrame', text: 'Ausência de derrame pleural ou pericárdico.', default: true },
          { id: 'astc-4', label: 'Aorta e TEP Normais', text: 'Aorta e tronco arterial pulmonar com calibre normal.', default: true }
        ]
      },
      {
        id: 'impressao-tipico-covid',
        title: 'IMPRESSÃO',
        options: [
          { id: 'imptc-1', label: 'Padrão Típico COVID-19', text: 'Padrão típico de / comumente observado na pneumonia pela COVID-19.', exclusiveGroupId: 'impressao-tipico-group', default: true },
          { id: 'imptc-2', label: 'Em Contexto Pertinente', text: 'Em contexto pertinente, o conjunto de achados pode representar pneumonia de etiologia viral, em especial pelo novo coronavirus (SARS-CoV-2). Correlacionar clinicamente.', exclusiveGroupId: 'impressao-tipico-group' }
        ]
      }
    ]
  },
  {
    id: 'angiotc-torax-tep',
    name: 'AngioTC Tórax (TEP)',
    modality: Modality.TC,
    techniqueText: 'Realizada aquisição helicoidal durante a administração endovenosa de meio de contraste, otimizada para o estudo arterial pulmonar.',
    sections: [
        {
            id: 'arterias-pulmonares',
            title: 'ARTÉRIAS PULMONARES',
            options: [
                { id: 'ap-1', label: 'Sem TEP', text: 'Tronco da artéria pulmonar e seus ramos principais, lobares e segmentares pérvios, sem falhas de enchimento.', default: true },
                { id: 'ap-2', label: 'TEP Agudo', text: 'Falhas de enchimento centrais no tronco/ramos principais pulmonares (TEP agudo).' },
                { id: 'ap-3', label: 'TEP Segmentar', text: 'Falhas de enchimento em ramos segmentares/subsegmentares, compatível com TEP agudo.' }
            ]
        },
        {
            id: 'sobrecarga-vd',
            title: 'SINAIS DE SOBRECARGA',
            options: [
                { id: 'sc-1', label: 'Sem Sobrecarga', text: 'Relação VD/VE preservada. Septo interventricular centrado.', default: true },
                { id: 'sc-2', label: 'Sobrecarga VD', text: 'Dilatação do ventrículo direito e abaulamento do septo interventricular para a esquerda (Sinais de sobrecarga pressórica do VD).' }
            ]
        },
        {
            id: 'parenquima-tep',
            title: 'PARÊNQUIMA',
            options: [
                { id: 'par-tep-1', label: 'Normal', text: 'Ausência de infartos pulmonares.', default: true },
                { id: 'par-tep-2', label: 'Infarto', text: 'Opacidade triangular de base pleural (infarto pulmonar).' },
                { id: 'par-tep-3', label: 'Atelectasias', text: 'Faixas de atelectasia subsegmentares basais.' },
            ]
        }
    ]
  },
  {
    id: 'tc-abdomen-total',
    name: 'TC Abdome Total (CC)',
    modality: Modality.TC,
    techniqueText: 'Realizada aquisição helicoidal em aparelho multidetector, seguida de reformatações multiplanares e tridimensionais, após a administração do meio de contraste venoso.',
    sections: [
      {
        id: 'figado-tc',
        title: 'FÍGADO',
        sticky: true,
        options: [
          { id: 'fig-tc-1', label: 'Normal', text: 'Fígado com dimensões, contornos e coeficientes de atenuação normais, com realce homogêneo pelo contraste. Vias biliares não dilatadas.', default: true },
          { id: 'fig-tc-2', label: 'Esteatose', text: 'Fígado com redução difusa dos coeficientes de atenuação (esteatose).' },
          { id: 'fig-tc-3', label: 'Cisto Simples', text: 'Imagem nodular hipodensa, que não realça pelo contraste, no segmento VI (cisto simples).' }
        ]
      },
      {
        id: 'pancreas-tc',
        title: 'PÂNCREAS E BAÇO',
        sticky: true,
        options: [
          { id: 'panc-tc-1', label: 'Normais', text: 'Pâncreas e baço com aspecto tomográfico normal.', default: true },
          { id: 'panc-tc-2', label: 'Pancreatite', text: 'Pâncreas com aumento difuso e densificação da gordura peripancreática (pancreatite aguda).' }
        ]
      },
      {
        id: 'rins-adrenais-tc',
        title: 'RINS E ADRENAIS',
        sticky: true,
        options: [
          { id: 'rins-tc-1', label: 'Normais', text: 'Rins e adrenais sem alterações. Sistemas coletores não dilatados.', default: true },
          { id: 'rins-tc-2', label: 'Cálculo', text: 'Imagem cálcica no grupo calicinal inferior do rim direito (cálculo).' }
        ]
      },
      {
        id: 'vasos-linfonodos-tc',
        title: 'GRANDES VASOS E LINFONODOS',
        sticky: true,
        options: [
          { id: 'vasc-tc-1', label: 'Normais', text: 'Aorta e veia cava de calibre normal. Ausência de linfonodomegalias retroperitoneais.', default: true }
        ]
      }
    ]
  },
  {
    id: 'tc-seios-face-padrao',
    name: 'TC Seios da Face',
    modality: Modality.TC,
    techniqueText: 'Realizada aquisição helicoidal em aparelho multidetector, com reformatações nos planos axial, coronal e sagital.',
    sections: [
        {
            id: 'seios-maxilares',
            title: 'SEIOS MAXILARES',
            options: [
                { id: 'max-1', label: 'Normais', text: 'Seios maxilares normotransparentes.', default: true },
                { id: 'max-2', label: 'Sinusopatia', text: 'Material com densidade de partes moles preenchendo o seio maxilar direito (sinusopatia).' }
            ]
        },
        {
            id: 'seios-etmoidais-esfenoidais',
            title: 'SEIOS ETMOIDAIS E ESFENOIDAIS',
            options: [
                { id: 'etm-1', label: 'Normais', text: 'Células etmoidais e seios esfenoidais bem aerados.', default: true },
                { id: 'etm-2', label: 'Velamento', text: 'Velamento das células etmoidais anteriores.' }
            ]
        },
        {
            id: 'seios-frontais',
            title: 'SEIOS FRONTAIS',
            options: [
                { id: 'front-1', label: 'Normais', text: 'Seios frontais normotransparentes.', default: true }
            ]
        },
        {
            id: 'fossas-nasais',
            title: 'FOSSAS NASAIS',
            options: [
                { id: 'fossas-1', label: 'Normal', text: 'Complexos ostiomeatais pérvios. Septo nasal centrado.', default: true },
                { id: 'fossas-2', label: 'Desvio Septal', text: 'Desvio do septo nasal para a esquerda.' }
            ]
        }
    ]
  },
  {
    id: 'tc-articulacoes-temporomandibulares',
    name: 'TC Articulações Temporomandibulares',
    modality: Modality.TC,
    techniqueText: 'Foram obtidas imagens com a boca aberta e fechada.',
    sections: [
      {
        id: 'atm-direita',
        title: 'DIREITA',
        options: [
          { id: 'atmd-1', label: 'Normal', text: 'Côndilo mandibular, fossa glenoide e eminência articular temporal com morfologia densidade normais. Espaço articular preservado. É normal a translação anterior do côndilo mandibular com a abertura bucal.', default: true },
          { id: 'atmd-2', label: 'Degeneração Condilar', text: 'Alterações degenerativas no côndilo mandibular, com esclerose subcondral e osteófitos.' }
        ]
      },
      {
        id: 'atm-esquerda',
        title: 'ESQUERDA',
        options: [
          { id: 'atme-1', label: 'Normal', text: 'Côndilo mandibular, fossa glenoide e eminência articular temporal com morfologia densidade normais. Espaço articular preservado. É normal a translação anterior do côndilo mandibular com a abertura bucal.', default: true },
          { id: 'atme-2', label: 'Anquilose', text: 'Anquilose da articulação temporomandibular.' }
        ]
      }
    ]
  },
  {
    id: 'tc-cavum',
    name: 'TC Cavum',
    modality: Modality.TC,
    techniqueText: 'Foram obtidas imagens sem o uso de contraste.',
    sections: [
      {
        id: 'coluna-aerea-cavum',
        title: 'COLUNA AÉREA',
        options: [
          { id: 'cac-1', label: 'Ampla e Permeável', text: 'Coluna aérea do cavum ampla e permeável.', default: true },
          { id: 'cac-2', label: 'Reduzida', text: 'Redução da coluna aérea do cavum (hipertrofia adenoideana).' }
        ]
      },
      {
        id: 'torus-fossetas',
        title: 'TORUS E FOSSETAS',
        options: [
          { id: 'tf-1', label: 'Anatômicos', text: 'Torus tubários e fossetas de Rosenmüller com aspecto anatômico.', default: true }
        ]
      },
      {
        id: 'musculatura-faringea-tc',
        title: 'MUSCULATURA FARÍNGEA',
        options: [
          { id: 'mf-1', label: 'Sem Alterações', text: 'Musculatura faríngea sem alterações evidentes.', default: true }
        ]
      },
      {
        id: 'gordura-parafaringea-tc',
        title: 'GORDURA PARAFARÍNGEA',
        options: [
          { id: 'gp-1', label: 'Preservada', text: 'Gordura parafaríngea preservada.', default: true }
        ]
      },
      {
        id: 'linfonodos-cavum-tc',
        title: 'LINFONODOS',
        options: [
          { id: 'lc-1', label: 'Ausentes', text: 'Não há evidência de linfonodomegalias.', default: true },
          { id: 'lc-2', label: 'Presentes', text: 'Presença de linfonodomegalias em cadeia cervical.' }
        ]
      }
    ]
  },
  {
    id: 'tc-face-cavum-cefalometrico',
    name: 'TC Face e Cavum (Cefalométrico)',
    modality: Modality.TC,
    techniqueText: 'Foram obtidas imagens sem o uso de contraste. Indicação clínica: Estudo cefalométrico.',
    sections: [
      {
        id: 'coluna-aerea-cefalometrico',
        title: 'COLUNA AÉREA',
        options: [
          { id: 'cac-1', label: 'Ampla e Permeável', text: 'Coluna aérea do cavum ampla e permeável.', default: true },
          { id: 'cac-2', label: 'Medida Nasofaringe', text: 'A área da coluna aérea no nível da nasofaringe é de cerca de [...]mm².' },
          { id: 'cac-3', label: 'Medida Orofaringe', text: 'A área da coluna aérea no nível mais estreito da orofaringe é de [...]mm².' },
          { id: 'cac-4', label: 'Medida Epiglote', text: 'A área da coluna aérea logo acima da epiglote é de [...]mm².' }
        ]
      },
      {
        id: 'torus-fossetas-cefalometrico',
        title: 'TORUS E FOSSETAS',
        options: [
          { id: 'tfc-1', label: 'Anatômicos', text: 'Torus tubários e fossetas de Rosenmüller com aspecto anatômico.', default: true }
        ]
      },
      {
        id: 'musculatura-faringea-cefalometrico',
        title: 'MUSCULATURA FARÍNGEA',
        options: [
          { id: 'mfc-1', label: 'Sem Alterações', text: 'Musculatura faríngea sem alterações ao método.', default: true }
        ]
      },
      {
        id: 'gordura-parafaringea-cefalometrico',
        title: 'GORDURA PARAFARÍNGEA',
        options: [
          { id: 'gpc-1', label: 'Preservada', text: 'Gordura parafaríngea preservada.', default: true }
        ]
      },
      {
        id: 'linfonodos-cefalometrico',
        title: 'LINFONODOS',
        options: [
          { id: 'lc-1', label: 'Ausentes', text: 'Não há evidência de linfonodomegalias.', default: true }
        ]
      },
      {
        id: 'palato-lingua',
        title: 'PÁLATO MOLE E LÍNGUA',
        options: [
          { id: 'pl-1', label: 'Pálato Mole', text: 'O pálato mole tem cerca de [...]cm de comprimento e [...]cm de espessura.' },
          { id: 'pl-2', label: 'Língua', text: 'A língua tem cerca de [...]cm de comprimento e [...]cm de espessura.' }
        ]
      },
      {
        id: 'distancia-angulos',
        title: 'DISTÂNCIAS E ÂNGULOS',
        options: [
          { id: 'da-1', label: 'Mandíbula-Hioide', text: 'A distância da mandíbula ao hioide é de [...]cm.' },
          { id: 'da-2', label: 'Ângulo NSA', text: 'O ângulo NSA (nasion - sela - espinha nasal anterior) é de aproximadamente [...]o.' },
          { id: 'da-3', label: 'Ângulo NSB', text: 'O ângulo NSB (nasion - sela - gonion) é de aproximadamente [...]o.' },
          { id: 'da-4', label: 'Ângulo ASB', text: 'O ângulo ASB (espinha nasal anterior - sela - gonion) é de aproximadamente [...]o.' }
        ]
      }
    ]
  },
  {
    id: 'tc-laringe',
    name: 'TC Laringe',
    modality: Modality.TC,
    techniqueText: 'Foram obtidas imagens sem o uso de contraste.',
    sections: [
      {
        id: 'tecnica-laringe',
        title: 'TÉCNICA',
        options: [
          { id: 'tec-l-1', label: 'Aquisição em Fonação', text: 'Realizada aquisição adicional em fonação.' },
        ]
      },
      {
        id: 'epiglote',
        title: 'EPIGLOTE',
        options: [
          { id: 'epi-1', label: 'Sem Anormalidades', text: 'Epiglote sem anormalidades.', default: true }
        ]
      },
      {
        id: 'pregas',
        title: 'PREGAS FARINGOEPIGLÓTICAS',
        options: [
          { id: 'preg-1', label: 'Sem Alterações', text: 'Pregas faringoepiglóticas, glossoepiglótica e ariepiglóticas sem alterações.', default: true }
        ]
      },
      {
        id: 'valeculas-seios',
        title: 'VALÉCULAS E SEIOS PIRIFORMES',
        options: [
          { id: 'val-1', label: 'Configuração Normal', text: 'Valéculas e seios piriformes com configuração normal.', default: true }
        ]
      },
      {
        id: 'ventriculos',
        title: 'VENTRÍCULOS LARÍNGEOS',
        options: [
          { id: 'vent-l-1', label: 'Aspecto Normal', text: 'Ventrículos laríngeos com aspecto normal.', default: true }
        ]
      },
      {
        id: 'cordas-vocais',
        title: 'CORDAS VOCAIS',
        options: [
          { id: 'cv-1', label: 'Características Normais', text: 'Cordas vocais verdadeiras com características tomográficas normais.', default: true }
        ]
      },
      {
        id: 'comissura-anterior',
        title: 'COMISSURA ANTERIOR',
        options: [
          { id: 'ca-1', label: 'Livre', text: 'Comissura anterior livre.', default: true }
        ]
      },
      {
        id: 'regiao-subglotica',
        title: 'REGIÃO SUBGLÓTICA',
        options: [
          { id: 'rs-1', label: 'Sem Anormalidades', text: 'Região subglótica sem anormalidades.', default: true }
        ]
      },
      {
        id: 'cartilagens',
        title: 'CARTILAGENS LARÍNGEAS',
        options: [
          { id: 'cart-1', label: 'Sem Alterações', text: 'Cartilagens tireoide, cricoide e aritenoides sem alterações.', default: true }
        ]
      },
      {
        id: 'gordura-laringea',
        title: 'GORDURA LARÍNGEA',
        options: [
          { id: 'gl-1', label: 'Preservada', text: 'Gordura pré-epiglótica, paraglótica e paralaríngea preservada.', default: true }
        ]
      },
      {
        id: 'linfonodos-laringe',
        title: 'LINFONODOS',
        options: [
          { id: 'ln-l-1', label: 'Ausentes', text: 'Não há evidências de linfonodomegalias.', default: true }
        ]
      }
    ]
  },
  {
    id: 'tc-mastoides',
    name: 'TC Mastoides',
    modality: Modality.TC,
    techniqueText: 'Foram obtidas imagens multiplanares sem o uso de meio de contraste.',
    sections: [
      {
        id: 'mastoides-direita',
        title: 'DIREITA',
        options: [
          { id: 'md-1', label: 'Aeradas', text: 'Células da mastoide, antro mastoideo e caixa timpânica aerados.', default: true },
          { id: 'md-2', label: 'Ossículos Íntegros', text: 'Ossículos e parede lateral do ático íntegros.', default: true },
          { id: 'md-3', label: 'Labirinto Ósseo Anatômico', text: 'Labirinto ósseo de aspecto anatômico.', default: true },
          { id: 'md-4', label: 'Canal Facial Normal', text: 'Canal do facial sem alterações.', default: true },
          { id: 'md-5', label: 'Condutos Normais', text: 'Condutos auditivos interno e externo de calibre normal.', default: true }
        ]
      },
      {
        id: 'mastoides-esquerda',
        title: 'ESQUERDA',
        options: [
          { id: 'me-1', label: 'Aeradas', text: 'Células da mastoide, antro mastoideo e caixa timpânica aerados.', default: true },
          { id: 'me-2', label: 'Ossículos Íntegros', text: 'Ossículos e parede lateral do ático íntegros.', default: true },
          { id: 'me-3', label: 'Labirinto Ósseo Anatômico', text: 'Labirinto ósseo de aspecto anatômico.', default: true },
          { id: 'me-4', label: 'Canal Facial Normal', text: 'Canal do facial sem alterações.', default: true },
          { id: 'me-5', label: 'Condutos Normais', text: 'Condutos auditivos interno e externo de calibre normal.', default: true }
        ]
      }
    ]
  },
  {
    id: 'tc-orbitas',
    name: 'TC Órbitas',
    modality: Modality.TC,
    techniqueText: 'Foram obtidas imagens multiplanares sem o uso de contraste.',
    sections: [
      {
        id: 'globos-oculares',
        title: 'GLOBOS OCULARES',
        options: [
          { id: 'go-1', label: 'Normais', text: 'Globos oculares normoposicionados, simétricos, com forma, dimensões e densidade normais. Cristalinos em posição habitual.', default: true }
        ]
      },
      {
        id: 'nervos-musculos',
        title: 'NERVOS E MÚSCULOS',
        options: [
          { id: 'nm-1', label: 'Normais', text: 'Nervos ópticos com calibre e trajeto normais. Musculatura extrínseca com aspecto anatômico.', default: true }
        ]
      },
      {
        id: 'gordura-glandulas',
        title: 'GORDURA E GLÂNDULAS',
        options: [
          { id: 'gg-1', label: 'Normais', text: 'Gordura intraconal e extraconal homogênea. Glândulas lacrimais com topografia, dimensões e densidade normais.', default: true }
        ]
      },
      {
        id: 'regioes-adjacentes',
        title: 'REGIÕES ADJACENTES',
        options: [
          { id: 'ra-1', label: 'Normais', text: 'Regiões presseptais sem alterações. Não há evidências de lesões expansivas nos ductos nasolacrimais ou nos sacos lacrimais.', default: true }
        ]
      },
      {
        id: 'estrutura-ossea-orbitas',
        title: 'ESTRUTURA ÓSSEA',
        options: [
          { id: 'eo-1', label: 'Conservada', text: 'Estrutura óssea conservada.', default: true }
        ]
      }
    ]
  },
  {
    id: 'tc-pescoco',
    name: 'TC Pescoço',
    modality: Modality.TC,
    techniqueText: 'Foram obtidas imagens sem o uso de contraste.',
    sections: [
      {
        id: 'glandulas-salivares',
        title: 'GLÂNDULAS SALIVARES',
        options: [
          { id: 'gs-1', label: 'Normais', text: 'Glândulas submandibulares com forma, dimensões e densidade normais.', default: true }
        ]
      },
      {
        id: 'tireoide-tc',
        title: 'TIREOIDE',
        options: [
          { id: 'tir-1', label: 'Normal', text: 'Tireoide em posição habitual, com dimensões e contorno normais.', default: true }
        ]
      },
      {
        id: 'faringe-laringe-tc',
        title: 'FARINGE E LARINGE',
        options: [
          { id: 'fal-1', label: 'Sem Alterações', text: 'Estruturas da faringe e laringe sem alterações.', default: true }
        ]
      },
      {
        id: 'gordura-parafaringea-paralaringea',
        title: 'GORDURA PARAFARÍNGEA E PARALARÍNGEA',
        options: [
          { id: 'gpp-1', label: 'Preservada', text: 'Gordura parafaríngea e paralaríngea preservada.', default: true }
        ]
      },
      {
        id: 'traqueia-esofago',
        title: 'TRAQUEIA E ESÔFAGO',
        options: [
          { id: 'te-1', label: 'Preservados', text: 'Traqueia e esôfago cervical de aspecto preservado.', default: true }
        ]
      },
      {
        id: 'linfonodos-pescoco-tc',
        title: 'LINFONODOS',
        options: [
          { id: 'lnp-1', label: 'Ausentes', text: 'Não há evidência de linfonodomegalias.', default: true }
        ]
      },
      {
        id: 'planos-musculares',
        title: 'PLANOS MUSCULARES',
        options: [
          { id: 'pm-1', label: 'Preservados', text: 'Planos musculares preservados.', default: true }
        ]
      }
    ]
  },
  {
    id: 'tc-sela-turca',
    name: 'TC Sela Turca',
    modality: Modality.TC,
    techniqueText: 'Foram obtidas imagens sem o uso de contraste.',
    sections: [
      {
        id: 'glandula-hipofisaria',
        title: 'GLÂNDULA HIPOFISÁRIA',
        options: [
          { id: 'gh-1', label: 'Normal', text: 'Glândula hipofisária com dimensões normais e realce homogêneo pós-contraste.', default: true }
        ]
      },
      {
        id: 'haste-hipofisaria',
        title: 'HASTE HIPOFISÁRIA',
        options: [
          { id: 'hh-1', label: 'Preservada', text: 'Haste hipofisária com espessura preservada.', default: true }
        ]
      },
      {
        id: 'cisterna-suprasselar',
        title: 'CISTERNA SUPRASSELAR',
        options: [
          { id: 'css-1', label: 'Sem Alterações', text: 'Cisterna suprasselar sem alterações.', default: true }
        ]
      },
      {
        id: 'processo-expansivo',
        title: 'PROCESSO EXPANSIVO',
        options: [
          { id: 'pe-1', label: 'Ausente', text: 'Não há evidência de processo expansivo.', default: true }
        ]
      },
      {
        id: 'correlacao-rm',
        title: 'CORRELAÇÃO',
        options: [
          { id: 'crm-1', label: 'Sugerir RM', text: 'Caso a indicação clínica de pesquisa de microadenoma, sugerimos correlacionar com ressonância magnética.', default: true }
        ]
      }
    ]
  },
  {
    id: 'tc-coluna-lombo-sacra',
    name: 'TC Coluna Lombo-Sacra',
    modality: Modality.TC,
    techniqueText: 'O estudo realizado com tomógrafo multi-slice, através de aquisição volumétrica dos dados com ____mm de colimação, sem / antes e após / durante a administração do meio de contraste venoso, que foram pós-processados, obtendo-se imagens axiais e reconstruções multiplanares e tridimensionais, demonstrou:',
    sections: [
      {
        id: 'artrodese-metalica',
        title: 'ARTRODESE METÁLICA',
        options: [
          { id: 'am-1', label: 'Hastes e Parafusos Íntegros', text: 'Artrodese metálica através de hastes e parafusos transpediculares, fixados aos corpos vertebrais de L3 a S1. Os parafusos encontram-se íntegros, bem posicionados e sem sinais de radioluscência ao redor.', default: true },
          { id: 'am-2', label: 'Fratura Parafuso', text: 'Observa-se fratura no terço médio dos parafusos de S1 à direita e de L3 bilateralmente, observando-se desalinhamento e discreta sobreposição dos fragmentos neste último à direita.' },
          { id: 'am-3', label: 'Parafuso L5 Recesso', text: 'O parafuso esquerdo de L5 tangencia o recesso lateral correspondente.' },
          { id: 'am-4', label: 'Parafuso L5 Anterior', text: 'O parafuso esquerdo de L5 ultrapassa a borda anterior deste corpo vertebral.' },
          { id: 'am-5', label: 'Cages Intersomáticos', text: 'Notam-se ainda, "cages" intersomáticos em L4-L5 e L5-S1 com material de enxerto de permeio integrando os platôs vertebrais correspondentes.' }
        ]
      },
      {
        id: 'corpos-vertebrais-lombo-sacra',
        title: 'CORPOS VERTEBRAIS',
        options: [
          { id: 'cvls-1', label: 'Anatômicos', text: 'Corpos vertebrais anatômicos.', default: true },
          { id: 'cvls-2', label: 'Desmineralização', text: 'Sinais de desmineralização óssea difusa.' },
          { id: 'cvls-3', label: 'Osteófitos Incipientes', text: 'Corpos vertebrais de altura preservada, apresentando osteofitos marginais incipientes.' },
          { id: 'cvls-4', label: 'Nódulo de Schmorl', text: 'Nódulo de Schmorl no platô superior de L3.' },
          { id: 'cvls-5', label: 'Depressão Platô L1', text: 'Depressão do platô superior com redução da altura do corpo vertebral de L1. Há retrodesvio da porção superior do muro posterior de L1, sem evidência de compressão significativa sobre a face ventral do saco dural.' }
        ]
      },
      {
        id: 'pediculos-arcos-posteriores',
        title: 'PEDÍCULOS E ARCOS POSTERIORES',
        options: [
          { id: 'pap-1', label: 'Íntegros', text: 'Pedículos e estruturas dos arcos posteriores íntegros.', default: true },
          { id: 'pap-2', label: 'Laminectomia', text: 'Sinais de laminectomia em ...' }
        ]
      },
      {
        id: 'articulacoes-interapofisarias-sacroiliacas',
        title: 'ARTICULAÇÕES INTERAPOFISÁRIAS E SACRO-ILÍACAS',
        options: [
          { id: 'aiss-1', label: 'Sem Alterações', text: 'Articulações interapofisárias sem alterações.', default: true },
          { id: 'aiss-2', label: 'Esclerose Subcondral', text: 'Observa-se esclerose subcondral junto às articulações interapofisárias e às margens articulares das sacro-ilíacas, notando-se gás intra-articular nestas últimas.' },
          { id: 'aiss-3', label: 'Artrose Interapofisária', text: 'Sinais de atrose interapofisária em...' },
          { id: 'aiss-4', label: 'Anquilose', text: 'Presença de material denso adjacente as articulações interapofisárias de L4-L4 e L5-S1, sugestivo de enxerto ósseo, associado a sinais de anquilose das mesmas. Nota-se também, anquilose parcial dos corpos vertebrais de L5 e S1.' }
        ]
      },
      {
        id: 'espacos-intersomaticos',
        title: 'ESPAÇOS INTERSOMÁTICOS',
        options: [
          { id: 'eis-1', label: 'Mantidos', text: 'Espaços discais mantidos.', default: true },
          { id: 'eis-2', label: 'Redução e Gás', text: 'Diminuição da altura dos espaços intersomáticos de L3-L4 e L4-L5, associado à presença de gás intra-discal, indicativo de degeneração discal.' },
          { id: 'eis-3', label: 'Redução Degenerativa L5-S1', text: 'Redução da altura do espaço intersomático de L5-S1, associada a esclerose dos platôs vertebrais correspondentes, secundário a processo degenerativo.' },
          { id: 'eis-4', label: 'Gás Intradiscal', text: 'Presença de gás de intradiscal de L3-L4 a L5-S1.' }
        ]
      },
      {
        id: 'canal-neural-foramens',
        title: 'CANAL VERTEBRAL E FORAMENS',
        options: [
          { id: 'cnf-1', label: 'Amplitude Normal', text: 'Canal vertebral, foramens neurais e recessos laterais de amplitude normal.', default: true },
          { id: 'cnf-2', label: 'Redução Amplitude Forames', text: 'Redução da amplitude dos forames neurais de ...' },
          { id: 'cnf-3', label: 'Sem Hérnia Discal', text: 'Não há sinais de hérnia discal.' }
        ]
      }
    ]
  },
  {
    id: 'tc-coluna-cervical',
    name: 'TC Coluna Cervical',
    modality: Modality.TC,
    techniqueText: 'O estudo realizado com tomógrafo multi-slice, através de aquisição volumétrica dos dados com ______mm de colimação, sem / antes e após / durante a administração do meio de contraste venoso, que foram pós-processados, obtendo-se imagens axiais e reconstruções multiplanares e tridimensionais, demonstrou:',
    sections: [
      {
        id: 'artrodese-cervical',
        title: 'ARTRODESE CERVICAL',
        options: [
          { id: 'ac-1', label: 'Placa e Parafusos Íntegros', text: 'Artrodese metálica com placa e parafusos fixados anteriormente aos corpos vertebrais de C4 a C7, sem sinais de radioluscência circunjacente.', default: true },
          { id: 'ac-2', label: 'Fratura Parafuso C7', text: 'Nota-se fratura no terço médio do parafuso direito de C7, sem desvio significativo do fragmento distal.' },
          { id: 'ac-3', label: 'Espaçadores Intersomáticos', text: 'Há também, espaçadores intersomáticos nos níveis estudados, com material de enxerto ósseo de permeio, notando-se sinais de osteointegração aos platôs vertebraais adjacentes.' }
        ]
      },
      {
        id: 'corpos-vertebrais-cervical-tc',
        title: 'CORPOS VERTEBRAIS',
        options: [
          { id: 'cvc-1', label: 'Anatômicos', text: 'Corpos vertebrais anatômicos.', default: true },
          { id: 'cvc-2', label: 'Altura Preservada', text: 'Corpos vertebrais de altura preservada.' },
          { id: 'cvc-3', label: 'Osteófitos Incipientes', text: 'Corpos vertebrais de altura preservada, apresentando osteofitos marginais incipientes.' }
        ]
      },
      {
        id: 'pediculos-arcos-posteriores-cervical',
        title: 'PEDÍCULOS E ARCOS POSTERIORES',
        options: [
          { id: 'papc-1', label: 'Íntegros', text: 'Pedículos e estruturas dos arcos posteriores íntegros.', default: true },
          { id: 'papc-2', label: 'Demais Estruturas Íntegros', text: 'Pedículos e demais estruturas dos arcos posteriores íntegros.' }
        ]
      },
      {
        id: 'articulacoes-cervical',
        title: 'ARTICULAÇÕES CERVICAL',
        options: [
          { id: 'acerv-1', label: 'Sem Alterações', text: 'Articulações interapofisárias e unciformes sem alterações.', default: true },
          { id: 'acerv-2', label: 'Interapofisárias Sem Alterações', text: 'Articulações interapofisárias sem alterações.' },
          { id: 'acerv-3', label: 'Unciformes e Interapofisárias Sem Alterações', text: 'Articulações unciformes e interapofisárias sem alterações significativas.' }
        ]
      },
      {
        id: 'espacos-discais-cervical-tc',
        title: 'ESPAÇOS DISCAIS',
        options: [
          { id: 'edc-1', label: 'Mantidos', text: 'Espaços discais mantidos.', default: true }
        ]
      },
      {
        id: 'canal-neural-cervical',
        title: 'CANAL VERTEBRAL E FORAMENS NEURAIS',
        options: [
          { id: 'cncf-1', label: 'Amplitude Normal', text: 'Canal vertebral e foramens neurais de amplitude normal.', default: true },
          { id: 'cncf-2', label: 'Amplitude Padrão', text: 'Canal vertebral e foramens neurais com amplitude dentro do padrão da normalidade.' },
          { id: 'cncf-3', label: 'Sem Hérnia Discal', text: 'Não há sinais de hérnia discal.' }
        ]
      }
    ]
  },
  {
    id: 'tc-torax-abdome-pelve',
    name: 'TC Tórax, Abdome e Pelve',
    modality: Modality.TC,
    techniqueText: 'Realizada aquisição volumétrica multislice no plano axial, com a administração de contraste endovenoso, que mostrou:',
    sections: [
      {
        id: 'torax-tc-tap',
        title: 'TÓRAX',
        options: [
          { id: 'tx-1', label: 'Traquéia Centrada', text: 'Traquéia centrada.', default: true },
          { id: 'tx-2', label: 'Carina e Brônquios Normais', text: 'Carina e brônquios fontes sem alterações.', default: true },
          { id: 'tx-3', label: 'Parênquima Pulmonar Normal', text: 'Parênquima pulmonar com valores de atenuação dentro dos limites da normalidade.', default: true },
          { id: 'tx-4', label: 'Sem Derrame Pleural', text: 'Não há derrame pleural.', default: true },
          { id: 'tx-5', label: 'Aorta Anatômica', text: 'Aorta anatômica.', default: true },
          { id: 'tx-6', label: 'Sem Linfonodomegalias Mediastino', text: 'Não detectamos linfonodomegalias no mediastino.', default: true },
          { id: 'tx-7', label: 'Mediastino Normal', text: 'Mediastino sem alterações.', default: true },
          { id: 'tx-8', label: 'Mediastino Centrado', text: 'Mediastino centrado.', default: true },
          { id: 'tx-9', label: 'Superfícies Pleura Lisas', text: 'Superfícies pleurais lisas.', default: true },
          { id: 'tx-10', label: 'Calcificações Vasculares', text: 'Calcificações parietais vasculares.' },
          { id: 'tx-11', label: 'Coração Normal', text: 'Coração de volume normal.', default: true },
          { id: 'tx-12', label: 'Enfisema', text: 'Enfisema centrilobular e para-septal.' },
          { id: 'tx-13', label: 'Reticulação e Favo de Mel', text: 'Reticulação e padrão em favo de mel, subpleural, predominando nas periferias e nas bases pulmonares, de situação posterior.' },
          { id: 'tx-14', label: 'Linha Subpleural e Espessamento', text: 'Linha subpleural e espessamento dos septos interlobulares, associada a opacidades ventilatório-dependentes na periferia posterior dos pulmões.' },
          { id: 'tx-15', label: 'Vidro Fosco Ápice D', text: 'Opacidade do tipo vidro fosco no ápice pulmonar direito.' },
          { id: 'tx-16', label: 'Opacidades Reticulares e Faveolamento', text: 'Opacidades reticulares na cortical de ambos os pulmões, onde se observam áreas de faveolamento, sugerindo fibrose.' },
          { id: 'tx-17', label: 'Opacidades Retículo-nodulares', text: 'Observam-se opacidades retículo-nodulares e de árvore em brotamento no segmento #.' },
          { id: 'tx-18', label: 'Espessamento Peribroncovascular', text: 'Espessamento peri-bronco-vascular bilateralmente.' },
          { id: 'tx-19', label: 'Aorta Aneurismática', text: 'Aorta aneurismática com trombos murais e calcificações parietais, medindo a ascendente ## e a descendente ## nos maiores diâmetros axiais.' },
          { id: 'tx-20', label: 'Dissecção Aorta Torácica', text: 'Observa-se dissecção da aorta torácica descendente ao nível do átrio esquerdo, sendo a luz falsa mais lateral e posterior, e encontra-se parcialmente trombosada.' }
        ]
      },
      {
        id: 'abdome-pelve-tc-tap',
        title: 'ABDOME E PELVE',
        options: [
          { id: 'ap-1', label: 'Fígado Homogêneo', text: 'Fígado com densidade homogênea.', default: true },
          { id: 'ap-2', label: 'Fígado Isodenso', text: 'Fígado isodenso e de dimensões normais. Ausência de sinais de dilatação biliar intra-hepática.', default: true },
          { id: 'ap-3', label: 'Fígado Normal', text: 'Fígado com dimensões normais, contorno regular e densidade homogênea, com realce homogêneo pós- contraste.', default: true },
          { id: 'ap-4', label: 'Cistos Hepáticos', text: 'Cistos hepáticos no segmento ###.' },
          { id: 'ap-5', label: 'Vesícula Biliar Normal', text: 'Vesícula biliar sem alteração ao método.', default: true },
          { id: 'ap-6', label: 'Vesícula Biliar Não Indiv.', text: 'Vesícula biliar não individualizada.' },
          { id: 'ap-7', label: 'Pâncreas Aumentado', text: 'Pâncreas difusamente aumentado de volume, com infiltração edematosa da gordura mesentérica adjacente.' },
          { id: 'ap-8', label: 'Baço e Pâncreas Normais', text: 'Baço e pâncreas sem alterações.', default: true },
          { id: 'ap-9', label: 'Adrenais Anatômicas', text: 'Adrenais anatômicas.', default: true },
          { id: 'ap-10', label: 'Rins Normais (Contraste)', text: 'Rins com topografia, forma e dimensões normais, eliminando satisfatoriamente o meio de contraste.', default: true },
          { id: 'ap-11', label: 'Rins Normais (Pielocalicial)', text: 'Rins de dimensões e topografia normais, sem sinais de dilatação pielocalicial.', default: true },
          { id: 'ap-12', label: 'Rins Normais (Cálculos/Dilatação)', text: 'Rins tópicos, com dimensões normais, sem evidências de cálculos ou dilatação dos sistemas pielocalicianos.', default: true },
          { id: 'ap-13', label: 'Cálculo Renal', text: 'Cálculo medindo ### no grupamento caliciano superior médio inferior do rim direito / esquerdo.' },
          { id: 'ap-14', label: 'Imagem Supra-Renal', text: 'Imagem hipodensa medindo ### na topografia da supra-renal direita / esquerda com densidade ## UH, podendo corresponder a adenoma.' },
          { id: 'ap-15', label: 'Cisto Cortical', text: 'Imagem hipodensa arredondada, medindo ### na cortical superior / média / inferior do rim direito / esquerdo, não captante de contraste, compatível com cisto cortical.' },
          { id: 'ap-16', label: 'Cistos Corticais', text: 'Cistos corticais no rim #.' },
          { id: 'ap-17', label: 'Líquido Para-renal', text: 'Nota-se líquido no espaço para-renal anterior e nas goteiras parieto-cólicas bilateralmente, causando espessamento das fáscias peri-renal e látero-conal.' },
          { id: 'ap-18', label: 'Ureteres Pérvios', text: 'Ureteres pérvios.', default: true },
          { id: 'ap-19', label: 'Aorta e VCI Normais', text: 'Aorta e veia cava inferior sem anormalidade.', default: true },
          { id: 'ap-20', label: 'Aorta Tóraco-Abdominal Aneurismática', text: 'Aorta tóraco-abdominal aneurismática, medindo ### nos maiores eixos até o nível da bifurcação das artérias renais depois volta a apresentar calibre normal.' },
          { id: 'ap-21', label: 'Aorta Abdominal Normal', text: 'Aorta abdominal de calibre, trajeto e fluxos normais.', default: true },
          { id: 'ap-22', label: 'Artéria Ilíaca Comum', text: 'Artéria ilíaca comum # mede # nos maiores eixos e a esquerda mede #.' },
          { id: 'ap-23', label: 'Sem Ascite/Linfonodomegalias Retroperitônio', text: 'Não detectamos ascite, nem linfonodomegalias no retroperitônio.', default: true },
          { id: 'ap-24', label: 'Espessamento Cólon Descendente', text: 'Aparente espessamento concêntrico da parede do cólon descendente, com redução de seu diâmetro intramural, associado a espessamento da fáscia látero-conal ipsilateral.' },
          { id: 'ap-25', label: 'Diastase Reto-Abdominais', text: 'Diastase dos músculos reto-abdominais.' },
          { id: 'ap-26', label: 'Útero Normal', text: 'Útero sem anormalidades.', default: true },
          { id: 'ap-27', label: 'Útero e Anexos Normais', text: 'Útero e anexos sem alterações detectáveis.', default: true },
          { id: 'ap-28', label: 'Próstata Normal', text: 'Próstata com forma, volume e textura normais.', default: true },
          { id: 'ap-29', label: 'Vesículas Seminais Anatômicas', text: 'Vesículas seminais anatômicas.', default: true },
          { id: 'ap-30', label: 'Sem Lesões Pélvicas', text: 'Ausência de lesões expansivas na pelve.', default: true },
          { id: 'ap-31', label: 'Flebolitos', text: 'Flebolitos no oco pélvico.', default: true },
          { id: 'ap-32', label: 'Ampola Retal Centrada', text: 'Ampola retal centrada.', default: true },
          { id: 'ap-33', label: 'Fossas Ísquio-Retais Livres', text: 'Fossas ísquio- retais livres.', default: true },
        ]
      },
      {
        id: 'contraste-observacoes-tap',
        title: 'CONTRASTE / OBSERVAÇÕES',
        options: [
          { id: 'co-1', label: 'Contraste Não Usado (Recomendação)', text: 'O contraste iodado não foi utilizado por recomendação do médico assistente.' },
          { id: 'co-2', label: 'Contraste Não Usado (Alergia)', text: 'Não foi administrado contraste iodado devido a antecedentes alérgicos.' }
        ]
      }
    ]
  },
  {
    id: 'tc-abdome-pelve',
    name: 'TC Abdome e Pelve',
    modality: Modality.TC,
    techniqueText: 'Realizada aquisição volumétrica multislice no plano axial, com a administração de contraste endovenoso, que mostrou:',
    sections: [
      {
        id: 'bases-pulmonares-tcp',
        title: 'BASES PULMONARES',
        options: [
          { id: 'bp-1', label: 'Sem Alterações', text: 'Bases pulmonares sem alterações.', default: true }
        ]
      },
      {
        id: 'figado-tcp',
        title: 'FÍGADO',
        options: [
          { id: 'fig-1', label: 'Homogêneo', text: 'Fígado com densidade homogênea.', default: true },
          { id: 'fig-2', label: 'Isodenso', text: 'Fígado isodenso e de dimensões normais. Ausência de sinais de dilatação biliar intra-hepática.', default: true },
          { id: 'fig-3', label: 'Normal', text: 'Fígado com dimensões normais, contorno regular e densidade homogênea, com realce homogêneo pós- contraste.', default: true },
          { id: 'fig-4', label: 'Hepatopatia', text: 'Fígado de contornos lobulados com discretas faixas fibróticas subcapsulares, apresentando ainda áreas mal definidas, algo nodulares, com discreta captação tardia de contraste, inespecíficas. Não há evidências de nódulos hipervasculares. O aspecto sugere hepatopatia, podendo estar relacionada a nódulos fibróticos (de regeneração). A critério clínico correlacionar com RM.' },
          { id: 'fig-5', label: 'Cistos Hepáticos', text: 'Cistos hepáticos no segmento ###.' }
        ]
      },
      {
        id: 'vesicula-biliar-tcp',
        title: 'VESÍCULA BILIAR',
        options: [
          { id: 'vb-1', label: 'Sem Alteração', text: 'Vesícula biliar sem alteração ao método.', default: true },
          { id: 'vb-2', label: 'Não Indiv.', text: 'Vesícula biliar não individualizada.' }
        ]
      },
      {
        id: 'pancreas-tcp',
        title: 'PÂNCREAS E BAÇO',
        options: [
          { id: 'pb-1', label: 'Aumentado', text: 'Pâncreas difusamente aumentado de volume, com infiltração edematosa da gordura mesentérica adjacente.' },
          { id: 'pb-2', label: 'Sem Alterações', text: 'Baço e pâncreas sem alterações.', default: true }
        ]
      },
      {
        id: 'adrenais-tcp',
        title: 'ADRENAIS',
        options: [
          { id: 'adr-1', label: 'Anatômicas', text: 'Adrenais anatômicas.', default: true },
          { id: 'adr-2', label: 'Imagem Hipodensa Supra-Renal', text: 'Imagem hipodensa medindo ### na topografia da supra-renal direita / esquerda com densidade ## UH, podendo corresponder a adenoma.' }
        ]
      },
      {
        id: 'rins-tcp',
        title: 'RINS',
        options: [
          { id: 'r-1', label: 'Normais (Contraste)', text: 'Rins com topografia, forma e dimensões normais, eliminando satisfatoriamente o meio de contraste.', default: true },
          { id: 'r-2', label: 'Normais (Pielocalicial)', text: 'Rins de dimensões e topografia normais, sem sinais de dilatação pielocalicial.', default: true },
          { id: 'r-3', label: 'Normais (Cálculos/Dilatação)', text: 'Rins tópicos, com dimensões normais, sem evidências de cálculos ou dilatação dos sistemas pielocalicianos.', default: true },
          { id: 'r-4', label: 'Cálculo Renal', text: 'Cálculo medindo ### no grupamento caliciano superior médio inferior do rim direito / esquerdo.' },
          { id: 'r-5', label: 'Cisto Cortical', text: 'Imagem hipodensa arredondada, medindo ### na cortical superior / média / inferior do rim direito / esquerdo, não captante de contraste, compatível com cisto cortical.' },
          { id: 'r-6', label: 'Cistos Corticais', text: 'Cistos corticais no rim #.' },
          { id: 'r-7', label: 'Líquido Para-renal', text: 'Nota-se líquido no espaço para-renal anterior e nas goteiras parieto-cólicas bilateralmente, causando espessamento das fáscias peri-renal e látero-conal.' }
        ]
      },
      {
        id: 'vasos-tcp',
        title: 'GRANDES VASOS',
        options: [
          { id: 'v-1', label: 'Ureteres Pervios', text: 'Ureteres pérvios.', default: true },
          { id: 'v-2', label: 'Aorta e VCI Normais', text: 'Aorta e veia cava inferior sem anormalidade.', default: true },
          { id: 'v-3', label: 'Aorta Tóraco-Abdominal Aneurismática', text: 'Aorta tóraco-abdominal aneurismática, medindo ### nos maiores eixos até o nível da bifurcação das artérias renais depois volta a apresentar calibre normal.' },
          { id: 'v-4', label: 'Aorta Abdominal Normal', text: 'Aorta abdominal de calibre, trajeto e fluxos normais.', default: true },
          { id: 'v-5', label: 'Artéria Ilíaca Comum', text: 'Artéria ilíaca comum # mede # nos maiores eixos e a esquerda mede #.' }
        ]
      },
      {
        id: 'pelvis-tcp',
        title: 'PELVE',
        options: [
          { id: 'p-1', label: 'Sem Ascite/Linfonodomegalias Retroperitônio', text: 'Não detectamos ascite, nem linfonodomegalias no retroperitônio.', default: true },
          { id: 'p-2', label: 'Espessamento Cólon Descendente', text: 'Aparente espessamento concêntrico da parede do cólon descendente, com redução de seu diâmetro intramural, associado a espessamento da fáscia látero-conal ipsilateral.' },
          { id: 'p-3', label: 'Diastase Reto-Abdominais', text: 'Diastase dos músculos reto-abdominais.' },
          { id: 'p-4', label: 'Útero Normal', text: 'Útero sem anormalidades.', default: true },
          { id: 'p-5', label: 'Útero e Anexos Normais', text: 'Útero e anexos sem alterações detectáveis.', default: true },
          { id: 'p-6', label: 'Próstata Normal', text: 'Próstata com forma, volume e textura normais.', default: true },
          { id: 'p-7', label: 'Vesículas Seminais Anatômicas', text: 'Vesículas seminais anatômicas.', default: true },
          { id: 'p-8', label: 'Sem Lesões Pélvicas', text: 'Ausência de lesões expansivas na pelve.', default: true },
          { id: 'p-9', label: 'Flebolitos', text: 'Flebolitos no oco pélvico.', default: true },
          { id: 'p-10', label: 'Calcificações Vasculares Parietais', text: 'Calcificações vasculares parietais.' },
          { id: 'p-11', label: 'Ampola Retal Centrada', text: 'Ampola retal centrada.', default: true },
          { id: 'p-12', label: 'Fossas Ísquio-Retais Livres', text: 'Fossas ísquio- retais livres.', default: true }
        ]
      },
      {
        id: 'contraste-observacoes-tcp',
        title: 'CONTRASTE / OBSERVAÇÕES',
        options: [
          { id: 'co-1', label: 'Contraste Não Usado (Recomendação)', text: 'O contraste iodado não foi utilizado por recomendação do médico assistente.' },
          { id: 'co-2', label: 'Contraste Não Usado (Alergia)', text: 'Não foi administrado contraste iodado devido a antecedentes alérgicos.' }
        ]
      }
    ]
  },
  {
    id: 'tc-torax-abdome-pelve-padrao-2',
    name: 'TC Tórax, Abdome e Pelve (Padrão 2)',
    modality: Modality.TC,
    techniqueText: 'Imagens obtidas por tecnologia de múltiplos detectores, antes e após a administração do meio de contraste endovenoso. Administrado previamente contraste iodado diluído por via oral.',
    sections: [
      {
        id: 'analise-torax',
        title: 'ANÁLISE (TÓRAX)',
        options: [
          { id: 'atx-1', label: 'Estruturas Ósseas Normais', text: 'Estruturas ósseas sem alterações relevantes.', default: true },
          { id: 'atx-2', label: 'Espaços Pleura Virtuais', text: 'Espaços pleurais virtuais.', default: true },
          { id: 'atx-3', label: 'Parênquima Pulmonar Habitual', text: 'Parênquima pulmonar com atenuação habitual.', default: true },
          { id: 'atx-4', label: 'Vasculares Mediastinais Normais', text: 'Estruturas vasculares mediastinais sem anormalidades.', default: true },
          { id: 'atx-5', label: 'Sem Linfonodomegalias Mediastinais', text: 'Não se observam linfonodomegalias mediastinais.', default: true },
          { id: 'atx-6', label: 'Traqueia e Brônquios Patentes', text: 'Traquéia e brônquios principais patentes, de calibres normais.', default: true },
        ]
      },
      {
        id: 'analise-abdome-pelve',
        title: 'ANÁLISE (ABDOME E PELVE)',
        options: [
          { id: 'aap-1', label: 'Órgãos Abdominais Normais', text: 'Fígado, baço, pâncreas, rins e adrenais sem alterações significativas.', default: true },
          { id: 'aap-2', label: 'Veia Porta Pérvia', text: 'Veia porta pérvia.', default: true },
          { id: 'aap-3', label: 'Vias Biliares Sem Dilatação', text: 'Ausência de dilatação das vias biliares.', default: true },
          { id: 'aap-4', label: 'Sem Linfonodomegalias/Líquido Livre', text: 'Ausência de linfonodomegalias abdominais ou de líquido livre.', default: true },
          { id: 'aap-5', label: 'Aorta e Esplâncnicas Normais', text: 'Aorta e artérias esplâncnicas sem alterações significativas.', default: true },
          { id: 'aap-6', label: 'Bexiga Normal', text: 'Bexiga com boa repleção, paredes regulares e conteúdo homogêneo.', default: true }
        ]
      }
    ]
  },
  {
    id: 'angiotc-pescoco-sistemico',
    name: 'AngioTC Pescoço (Sistêmico)',
    modality: Modality.TC,
    techniqueText: 'Foram obtidas imagens após a injeção venosa de meio de contraste não-iônico, com reconstruções multiplanares e tridimensionais.',
    sections: [
      {
        id: 'arco-aortico-angiotc',
        title: 'ARCO AÓRTICO',
        options: [
          { id: 'aa-1', label: 'Calibre e Opacificação Preservados', text: 'Arco aórtico com calibre e opacificação preservados.', default: true },
          { id: 'aa-2', label: 'Ateromatose Leve', text: 'Arco aórtico tipo I, de curso e calibre normais, com leve ateromatose, que condiciona irregularidades parietais.' },
        ]
      },
      {
        id: 'troncos-supra-aorticos-subclavias',
        title: 'TRONCOS SUPRA-AÓRTICOS E SUBCLÁVIAS',
        options: [
          { id: 'tsas-1', label: 'Sem Alterações', text: 'Tronco braquiocefálico e artérias subclávias sem alterações.', default: true },
          { id: 'tsas-2', label: 'Ateromatose e Estenose', text: 'Tronco braquiocefálico e artérias subclávias ateromatosas, condicionando estenose leve no terço próximal da ...' },
        ]
      },
      {
        id: 'sistema-carotideo-direito',
        title: 'SISTEMA CAROTÍDEO DIREITO',
        options: [
          { id: 'scd-1', label: 'Carótida Comum Normal', text: 'Artéria carótida comum com origem habitual no tronco braquiocefálico, de calibre e opacificação normais.', default: true },
          { id: 'scd-2', label: 'Bulbo Carotídeo Leve Ateromatose', text: 'Bulbo carotídeo com leve ateromatose, sem determinar estenose relevante.' },
          { id: 'scd-3', label: 'Placas Bulbo Carotídeo', text: 'Bulbo carotídeo com placas não calcificadas/mistas, excêntricas/concêntricas e de superfícies regulares/irregulares, determinando estenose de % segundo o método de NASCET e % segundo o ECST.' },
          { id: 'scd-4', label: 'Carótidas Interna/Externa Normais', text: 'Artérias carótidas interna e externa sem anormalidades.', default: true },
          { id: 'scd-5', label: 'Placas Carótida Externa', text: 'Placas mistas na origem da artéria carótida externa, determinando estenose leve moderada (cerca de %).' },
          { id: 'scd-6', label: 'Tortuosidade Carótida Interna', text: 'Restante do segmento cervical da artéria carótida interna de calibre normal com acentuada tortuosidade e kinking/looping.' },
        ]
      },
      {
        id: 'sistema-carotideo-esquerdo',
        title: 'SISTEMA CAROTÍDEO ESQUERDO',
        options: [
          { id: 'sce-1', label: 'Carótida Comum Normal', text: 'Artéria carótida comum com origem habitual na croça da aorta, de calibre e opacificação normais.', default: true },
          { id: 'sce-2', label: 'Origem Conjunta TBC', text: 'Artéria carótida comum com origem conjunta com o tronco braquiocefálico (variação anatômica), de calibre e opacificação normais.' },
          { id: 'sce-3', label: 'Bulbo Carotídeo Leve Ateromatose', text: 'Bulbo carotídeo com leve ateromatose, sem determinar estenose relevante.' },
          { id: 'sce-4', label: 'Placas Bulbo Carotídeo', text: 'Bulbo carotídeo com placas não calcificadas/mistas, excêntricas/concêntricas e de superfícies regulares/irregulares, determinando estenose de % segundo o método de NASCET e % segundo o ECST.' },
          { id: 'sce-5', label: 'Carótidas Interna/Externa Normais', text: 'Artérias carótidas interna e externa sem anormalidades.', default: true },
          { id: 'sce-6', label: 'Placas Carótida Externa', text: 'Placas mistas na origem da artéria carótida externa, determinando estenose leve moderada (cerca de %).' },
          { id: 'sce-7', label: 'Tortuosidade Carótida Interna', text: 'Restante do segmento cervical da artéria carótida interna de calibre normal com acentuada tortuosidade e kinking/looping.' },
        ]
      },
      {
        id: 'sistema-vertebrobasilar',
        title: 'SISTEMA VERTEBROBASILAR',
        options: [
          { id: 'sv-1', label: 'Assimetria Vertebrais', text: 'Assimetria das artérias vertebrais, a direita/esquerda dominante.', default: true },
          { id: 'sv-2', label: 'Placas Origem Vertebral', text: 'Observam-se placas não calcificadas/mistas/calcificadas na origem da artéria vertebral direita/esquerda, condicionando estenose leve moderada acentuada.' },
          { id: 'sv-3', label: 'Vertebral Esquerda Direta da Aorta', text: 'Artéria vertebral esquerda se originando diretamente da aorta (variação anatômica), bem opacificada e sem sinais de estenose.' },
          { id: 'sv-4', label: 'Vertebral Direita Normal', text: 'Artéria vertebral direita com calibre e opacificação normais.', default: true },
          { id: 'sv-5', label: 'Basilar Normal', text: 'Artéria basilar com calibre e opacificação normais.', default: true },
        ]
      },
    ]
  },
  {
    id: 'angiotc-pescoco-lados',
    name: 'AngioTC Pescoço (Por Lados)',
    modality: Modality.TC,
    techniqueText: 'Foram obtidas imagens após a injeção venosa de meio de contraste não-iônico, com reconstruções multiplanares e tridimensionais.',
    sections: [
      {
        id: 'croca-aorta-angiotc-lados',
        title: 'CROÇA DA AORTA',
        options: [
          { id: 'caal-1', label: 'Sem Alterações', text: 'Croça da aorta sem alterações evidentes.', default: true },
        ]
      },
      {
        id: 'lado-direito-angiotc',
        title: 'LADO DIREITO',
        options: [
          { id: 'ld-1', label: 'Subclávia/Braquiocefálica Normal', text: 'Artérias subclávia e braquiocefálica com calibre normal.', default: true },
          { id: 'ld-2', label: 'Carótida Comum Livre', text: 'Artéria carótida comum livre de placas significativas.', default: true },
          { id: 'ld-3', label: 'Bulbo Carotídeo Preservado', text: 'Bulbo carotídeo e ramo interno de calibre preservado.', default: true },
          { id: 'ld-4', label: 'Placa Bulbo Carotídeo', text: 'Placa mista no bulbo carotídeo, determinando redução do calibre em cerca de [...]% (NASCET).', exclusiveGroupId: 'placa-ld-group' },
          { id: 'ld-5', label: 'Ramo Interno Livre', text: 'Ramo interno livre de placas.', default: true },
          { id: 'ld-6', label: 'Carótida Externa Sem Alterações', text: 'Artéria carótida externa sem alterações significativas.', default: true },
          { id: 'ld-7', label: 'Vertebral Normal', text: 'Artéria vertebral de calibre normal.', default: true },
        ]
      },
      {
        id: 'lado-esquerdo-angiotc',
        title: 'LADO ESQUERDO',
        options: [
          { id: 'le-1', label: 'Subclávia Normal', text: 'Artéria subclávia com calibre normal.', default: true },
          { id: 'le-2', label: 'Carótida Comum Livre', text: 'Artéria carótida comum livre de placas significativas.', default: true },
          { id: 'le-3', label: 'Bulbo Carotídeo Preservado', text: 'Bulbo carotídeo e ramo interno de calibre preservado.', default: true },
          { id: 'le-4', label: 'Placa Bulbo Carotídeo', text: 'Placa mista no bulbo carotídeo, determinando redução do calibre em cerca de [...]% (NASCET).', exclusiveGroupId: 'placa-le-group' },
          { id: 'le-5', label: 'Ramo Interno Livre', text: 'Ramo interno livre de placas.', default: true },
          { id: 'le-6', label: 'Carótida Externa Sem Alterações', text: 'Artéria carótida externa sem alterações significativas.', default: true },
          { id: 'le-7', label: 'Vertebral Normal', text: 'Artéria vertebral de calibre normal.', default: true },
        ]
      },
    ]
  },
  {
    id: 'tc-face-pescoco',
    name: 'TC Face e Pescoço',
    modality: Modality.TC,
    techniqueText: 'Realizados cortes axiais sem a administração intravenosa do meio de contraste iodado.',
    sections: [
      {
        id: 'faringe-laringe-tc-fp',
        title: 'FARINGE E LARINGE',
        options: [
          { id: 'fl-1', label: 'Sem Particularidades', text: 'Faringe e laringe: sem particularidades.', default: true }
        ]
      },
      {
        id: 'glandulas-salivares-maiores',
        title: 'GLÂNDULAS SALIVARES MAIORES',
        options: [
          { id: 'gsm-1', label: 'Sem Alterações Focais', text: 'Glândulas salivares maiores: sem alterações focais.', default: true }
        ]
      },
      {
        id: 'glandula-tireoide-tc-fp',
        title: 'GLÂNDULA TIREOIDE',
        options: [
          { id: 'gt-1', label: 'Sem Particularidades', text: 'Glândula tireoide: sem particularidades.', default: true }
        ]
      },
      {
        id: 'linfonodos-tc-fp',
        title: 'LINFONODOS',
        options: [
          { id: 'ln-1', label: 'Ausência de Linfonodomegalias', text: 'Linfonodos: ausência de linfonodomegalias.', default: true }
        ]
      },
      {
        id: 'orbitas-tc-fp',
        title: 'ÓRBITAS',
        options: [
          { id: 'orb-1', label: 'Sem Alterações', text: 'Órbitas: sem alterações.', default: true }
        ]
      },
      {
        id: 'septo-nasal-tc-fp',
        title: 'SEPTO NASAL',
        options: [
          { id: 'sn-1', label: 'Sinuoso', text: 'Septo nasal: sinuoso.', exclusiveGroupId: 'septo-nasal-group', default: true },
          { id: 'sn-2', label: 'Desviado Direita', text: 'Septo nasal: desviado para a direita.', exclusiveGroupId: 'septo-nasal-group' },
          { id: 'sn-3', label: 'Desviado Esquerda', text: 'Septo nasal: desviado para a esquerda.', exclusiveGroupId: 'septo-nasal-group' }
        ]
      },
      {
        id: 'cavidades-paranasais-tc-fp',
        title: 'CAVIDADES PARANASAIS',
        options: [
          { id: 'cp-1', label: 'Normoaeradas', text: 'Cavidades paranasais: normoaeradas.', default: true }
        ]
      },
      {
        id: 'estruturas-osseas-tc-fp',
        title: 'ESTRUTURAS ÓSSEAS',
        options: [
          { id: 'eo-1', label: 'Sem Particularidades', text: 'Estruturas ósseas: sem particularidades.', default: true }
        ]
      },
      {
        id: 'realces-focais-anomalos',
        title: 'REALCES FOCAIS ANÔMALOS',
        options: [
          { id: 'rfa-1', label: 'Ausentes', text: 'Realces focais anômalos: Ausentes.', default: true }
        ]
      },
      {
        id: 'comparacao-tc-fp',
        title: 'COMPARAÇÃO',
        options: [
          { id: 'comp-1', label: 'Exames Anteriores Indisponíveis', text: 'Exames anteriores indisponíveis para análise comparativa.', default: true },
          { id: 'comp-2', label: 'Em Comparação com o Estudo de', text: 'Em comparação com o estudo de [...]' }
        ]
      },
      {
        id: 'conclusao-tc-fp',
        title: 'CONCLUSÃO',
        options: [
          { id: 'conc-1', label: 'Exame Normal', text: 'Exame tomográfico da face e do pescoço dentro dos parâmetros da normalidade.', default: true }
        ]
      }
    ]
  },
  {
    id: 'tc-pancreas-neoplasia',
    name: 'TC Pâncreas (Protocolo Neoplasia)',
    modality: Modality.TC,
    techniqueText: 'Exame realizado com protocolo específico para pâncreas (fases pré-contraste, arterial tardia/pancreática e portal).',
    sections: [
      {
        id: 'contexto-oncologico',
        title: '',
        options: [
          { id: 'info-1', label: 'ACHADOS MAIS RELEVANTES NO CONTEXTO ONCOLÓGICO', text: '', display: 'info' }
        ]
      },
      {
        id: 'lesao-primaria',
        title: 'LESÃO PRIMÁRIA',
        options: [
          { id: 'lp-1', label: 'NÃO', text: 'Ausência de lesão focal pancreática detectável ao método.', default: true, exclusiveGroupId: 'lesao-primaria-group' },
          { id: 'lp-2', label: 'LESÃO PRIMÁRIA', text: 'Identificada lesão primária com as seguintes características:', exclusiveGroupId: 'lesao-primaria-group' },
          { id: 'lp-3', label: 'DESCREVER', text: 'Lesão primária: [DESCREVER CARACTERÍSTICAS DA LESÃO]', exclusiveGroupId: 'lesao-primaria-group' }
        ]
      },
      // Conditional Sections for Lesion Description
      {
        id: 'aspecto-lesao',
        title: 'ASPECTO',
        dependsOn: { optionId: 'lp-2' },
        options: [
          { id: 'asp-1', label: 'SÓLIDA', text: 'Aspecto: Sólida.', default: true, exclusiveGroupId: 'aspecto-group' },
          { id: 'asp-2', label: 'SÓLIDO-CÍSTICA', text: 'Aspecto: Sólido-cística.', exclusiveGroupId: 'aspecto-group' },
          { id: 'asp-3', label: 'CÍSTICA', text: 'Aspecto: Cística.', exclusiveGroupId: 'aspecto-group' },
        ]
      },
      {
        id: 'morfologia-lesao',
        title: 'MORFOLOGIA',
        dependsOn: { optionId: 'lp-2' },
        options: [
            { id: 'morf-1', label: 'EXPANSIVA', text: 'Morfologia: Expansiva.', default: true, exclusiveGroupId: 'morf-group' },
            { id: 'morf-2', label: 'INFILTRATIVA', text: 'Morfologia: Infiltrativa.', exclusiveGroupId: 'morf-group' },
        ]
      },
      {
        id: 'limites-lesao',
        title: 'LIMITES / CONTORNOS',
        dependsOn: { optionId: 'lp-2' },
        options: [
            { id: 'lim-1', label: 'IMPRECISOS', text: 'Limites: Imprecisos.', default: true, exclusiveGroupId: 'lim-group' },
            { id: 'lim-2', label: 'BEM DEFINIDOS', text: 'Limites: Bem definidos.', exclusiveGroupId: 'lim-group' },
        ]
      },
      {
        id: 'localizacao-lesao',
        title: 'LOCALIZAÇÃO',
        dependsOn: { optionId: 'lp-2' },
        options: [
            { id: 'loc-1', label: 'UNCINADO', text: 'Localização: Processo uncinado.', exclusiveGroupId: 'loc-group' },
            { id: 'loc-2', label: 'CABEÇA', text: 'Localização: Cabeça.', default: true, exclusiveGroupId: 'loc-group' },
            { id: 'loc-3', label: 'CORPO', text: 'Localização: Corpo.', exclusiveGroupId: 'loc-group' },
            { id: 'loc-4', label: 'CAUDA', text: 'Localização: Cauda.', exclusiveGroupId: 'loc-group' },
        ]
      },
      {
        id: 'medida-lesao',
        title: 'CITAR MEDIDA',
        dependsOn: { optionId: 'lp-2' },
        options: [
            { id: 'med-1', label: 'CITAR MEDIDA (MAIOR EIXO)', text: 'Medida: [...] cm no maior eixo.', default: true, exclusiveGroupId: 'med-group' },
        ]
      },
      {
        id: 'sugestao-lesao',
        title: 'SUGERIR (NEOPLASIA PRIMÁRIA PANCREÁTICA)',
        dependsOn: { optionId: 'lp-2' },
        options: [
            { id: 'sug-1', label: 'SUGERIR (NEOPLASIA PRIMÁRIA PANCREÁTICA)', text: 'Os achados sugerem o diagnóstico de neoplasia primária pancreática.', default: true, exclusiveGroupId: 'sug-group' },
        ]
      },
      // End of Conditional Sections
      {
        id: 'ducto-pancreatico',
        title: 'DUCTO PANCREÁTICO PRINCIPAL',
        options: [
          { id: 'dpp-1', label: 'NORMAL', text: 'Ducto pancreático principal de calibre preservado.', default: true, exclusiveGroupId: 'dpp-group' },
          { id: 'dpp-2', label: 'DILATADO', text: 'Dilatação do ducto pancreático principal a montante.', exclusiveGroupId: 'dpp-group' }
        ]
      },
      {
        id: 'vias-biliares-pancreas',
        title: 'VIAS BILIARES',
        options: [
          { id: 'vbp-1', label: 'NORMAL', text: 'Vias biliares intra e extra-hepáticas de calibre preservado.', default: true, exclusiveGroupId: 'vbp-group' },
          { id: 'vbp-2', label: 'DILATAÇÃO', text: 'Dilatação das vias biliares intra e extra-hepáticas.', exclusiveGroupId: 'vbp-group' }
        ]
      },
      {
        id: 'vasc-arterial',
        title: 'VASCULARIZAÇÃO ARTERIAL',
        options: [
          { id: 'va-1', label: 'NORMAL', text: 'Tronco celíaco, artéria hepática comum e artéria mesentérica superior com calibre e opacificação preservados, mantendo plano de clivagem gorduroso com o pâncreas.', default: true, exclusiveGroupId: 'va-group' },
          { id: 'va-2', label: 'CONTATO/INFILTRAÇÃO', text: 'A lesão mantém contato com a artéria [...] (< 180 graus / > 180 graus).', exclusiveGroupId: 'va-group' }
        ]
      },
      {
        id: 'vasc-venosa',
        title: 'VASCULARIZAÇÃO VENOSA',
        options: [
          { id: 'vv-1', label: 'NORMAL', text: 'Veia porta e veia mesentérica superior pérvias e com calibre preservado.', default: true, exclusiveGroupId: 'vv-group' },
          { id: 'vv-2', label: 'CONTATO/INFILTRAÇÃO', text: 'Sinais de envolvimento da veia [...] (contato / deformidade / trombose).', exclusiveGroupId: 'vv-group' }
        ]
      },
      {
        id: 'estruturas-regionais',
        title: 'ESTRUTURAS REGIONAIS',
        options: [
          { id: 'er-1', label: 'NORMAIS', text: 'Ausência de sinais de invasão de órgãos adjacentes.', default: true, exclusiveGroupId: 'er-group' },
          { id: 'er-2', label: 'CONTATO/INFILTRAÇÃO', text: 'Perda do plano de clivagem gorduroso com [...], sugerindo invasão.', exclusiveGroupId: 'er-group' }
        ]
      },
      {
        id: 'linfonodos-pancreas',
        title: 'LINFONODOMEGALIAS',
        options: [
          { id: 'lnp-1', label: 'AUSENTES', text: 'Ausência de linfonodomegalias locorregionais suspeitas.', default: true, exclusiveGroupId: 'lnp-group' },
          { id: 'lnp-2', label: 'SUSPEITOS', text: 'Linfonodos aumentados/heterogêneos na cadeia [...].', exclusiveGroupId: 'lnp-group' },
          { id: 'lnp-3', label: 'SECUNDÁRIOS', text: 'Linfonodomegalias com características de secundarismo em [...].', exclusiveGroupId: 'lnp-group' }
        ]
      },
      {
        id: 'liquido-livre-pancreas',
        title: 'LÍQUIDO LIVRE',
        options: [
          { id: 'llp-1', label: 'AUSENTE', text: 'Ausência de líquido livre na cavidade abdominal.', default: true, exclusiveGroupId: 'llp-group' },
          { id: 'llp-2', label: 'ASCITE (GRAU / LOCALIZAÇÃO)', text: 'Presença de ascite (laminar / moderada / volumosa).', exclusiveGroupId: 'llp-group' }
        ]
      },
      {
        id: 'peritoneo-pancreas',
        title: 'PERITÔNEO',
        options: [
          { id: 'pp-1', label: 'NÃO CITAR', text: '', default: true, exclusiveGroupId: 'pp-group' },
          { id: 'pp-2', label: 'NORMAL', text: 'Superfícies peritoneais lisas e regulares.', exclusiveGroupId: 'pp-group' },
          { id: 'pp-3', label: 'LOCALIZAÇÃO (CARCINOMATOSE)', text: 'Espessamento nodular peritoneal / omental, sugestivo de carcinomatose.', exclusiveGroupId: 'pp-group' }
        ]
      },
      {
        id: 'lesoes-distancia',
        title: 'LESÕES SUSPEITAS À DISTÂNCIA',
        options: [
          { id: 'ld-1', label: 'NÃO', text: 'Ausência de lesões focais hepáticas ou pulmonares (nos cortes incluídos) com características suspeitas.', default: true, exclusiveGroupId: 'ld-group' },
          { id: 'ld-2', label: 'LOCALIZAÇÃO (ÓRGÃOS)', text: 'Nódulos hepáticos/pulmonares suspeitos para implantes secundários.', exclusiveGroupId: 'ld-group' }
        ]
      }
    ]
  },
  {
    id: 'rm-cranio-padrao',
    name: 'RM Crânio (Padrão)',
    modality: Modality.RM,
    techniqueText: 'Realizadas sequências multiplanares ponderadas em T1, T2, FLAIR, Difusão e T2*.',
    sections: [
      {
        id: 'parenquima-rm',
        title: 'PARÊNQUIMA ENCEFÁLICO',
        options: [
          { id: 'par-rm-1', label: 'Normal', text: 'Parênquima encefálico com intensidade de sinal normal. Diferenciação cortico-subcortical preservada.', default: true },
          { id: 'par-rm-2', label: 'Gliose', text: 'Focos de hipersinal em T2/FLAIR na substância branca, inespecíficos, podendo corresponder a gliose por microangiopatia.' },
          { id: 'par-rm-3', label: 'Isquemia Aguda', text: 'Área com restrição à difusão da água no território da artéria cerebral média direita, compatível com isquemia aguda.' }
        ]
      },
      {
        id: 'ventriculos-rm',
        title: 'SISTEMA VENTRICULAR',
        options: [
          { id: 'vent-rm-1', label: 'Normal', text: 'Sistema ventricular supratentorial de morfologia e dimensões normais.', default: true }
        ]
      },
      {
        id: 'fossa-posterior-rm',
        title: 'FOSSA POSTERIOR',
        options: [
          { id: 'fp-rm-1', label: 'Normal', text: 'Cerebelo e tronco encefálico sem alterações.', default: true }
        ]
      }
    ]
  },
  {
    id: 'rm-coluna-lombar-padrao',
    name: 'RM Coluna Lombar (Padrão)',
    modality: Modality.RM,
    techniqueText: 'Realizadas sequências sagitais (T1, T2, STIR) e axiais (T2).',
    sections: [
        {
            id: 'alinhamento-rm-lombar',
            title: 'ALINHAMENTO',
            options: [
                { id: 'alin-rm-1', label: 'Preservado', text: 'Alinhamento vertebral preservado, com lordose fisiológica mantida.', default: true },
            ]
        },
        {
            id: 'corpos-rm-lombar',
            title: 'CORPOS VERTEBRAIS',
            options: [
                { id: 'corp-rm-1', label: 'Normais', text: 'Corpos vertebrais com altura e sinal medular normais.', default: true },
                { id: 'corp-rm-2', label: 'Degenerativos', text: 'Sinais de espondilodiscoartrose, com osteófitos marginais e desidratação discal.' }
            ]
        },
        {
            id: 'discos-rm-lombar',
            title: 'DISCOS INTERVERTEBRAIS',
            options: [
                { id: 'disc-rm-1', label: 'Sem Hérnia', text: 'Ausência de protrusões ou hérnias discais significativas.', default: true },
                { id: 'disc-rm-2', label: 'Hérnia L4-L5', text: 'Hérnia discal póstero-central em L4-L5, tocando a face ventral do saco dural.' },
                { id: 'disc-rm-3', label: 'Hérnia L5-S1', text: 'Hérnia discal póstero-lateral esquerda em L5-S1, comprimindo a raiz emergente de S1.' }
            ]
        },
        {
            id: 'canal-rm-lombar',
            title: 'CANAL VERTEBRAL',
            options: [
                { id: 'canal-rm-1', label: 'Amplitude Normal', text: 'Canal vertebral com amplitude preservada. Cone medular e cauda equina sem alterações.', default: true }
            ]
        }
    ]
  },
  {
    id: 'rm-joelho-padrao',
    name: 'RM Joelho (Padrão)',
    modality: Modality.RM,
    techniqueText: 'Realizadas sequências multiplanares com ponderações T1, T2 e densidade de prótons com supressão de gordura.',
    sections: [
        {
            id: 'meniscos-rm-joelho',
            title: 'MENISCOS',
            options: [
                { id: 'men-rm-1', label: 'Normais', text: 'Meniscos medial e lateral com morfologia e sinal normais.', default: true },
                { id: 'men-rm-2', label: 'Rotura MM', text: 'Rotura complexa no corno posterior do menisco medial.' },
                { id: 'men-rm-3', label: 'Rotura ML', text: 'Rotura horizontal no corpo do menisco lateral.' }
            ]
        },
        {
            id: 'ligamentos-rm-joelho',
            title: 'LIGAMENTOS',
            options: [
                { id: 'lig-rm-1', label: 'Íntegros', text: 'Ligamentos cruzados (anterior e posterior) e colaterais (medial e lateral) íntegros.', default: true },
                { id: 'lig-rm-2', label: 'Rotura LCA', text: 'Rotura completa do ligamento cruzado anterior.' }
            ]
        },
        {
            id: 'cartilagem-rm-joelho',
            title: 'CARTILAGEM E OSSO',
            options: [
                { id: 'cart-rm-1', label: 'Normal', text: 'Cartilagem de revestimento com espessura e sinal normais. Medular óssea sem edema.', default: true },
                { id: 'cart-rm-2', label: 'Condropatia', text: 'Sinais de condropatia patelar grau IV.' },
                { id: 'cart-rm-3', label: 'Edema Ósseo', text: 'Edema ósseo contusional no platô tibial lateral.' }
            ]
        },
        {
            id: 'liquido-rm-joelho',
            title: 'LÍQUIDO E CISTOS',
            options: [
                { id: 'liq-rm-1', label: 'Normal', text: 'Ausência de derrame articular significativo.', default: true },
                { id: 'liq-rm-2', label: 'Derrame', text: 'Derrame articular moderado.' },
                { id: 'liq-rm-3', label: 'Cisto Baker', text: 'Cisto de Baker.' }
            ]
        }
    ]
  },
  {
    id: 'rm-atm',
    name: 'RM Articulações Temporomandibulares (ATM)',
    modality: Modality.RM,
    techniqueText: 'Foram obtidas imagens com a boca aberta e fechada.',
    sections: [
      {
        id: 'atm-direita-rm',
        title: 'DIREITA',
        options: [
          { id: 'rm-atmd-1', label: 'Normal', text: 'Côndilo mandibular, fossa glenoide e eminência articular temporal com morfologia e sinal normais. Espaço articular preservado. Não há derrame articular. Excursão condiliana satisfatória. Menisco em posição anatômica, com contorno regular e intensidade de sinal preservados, movimentando-se normalmente com a translação condiliana. Tecido retromeniscal sem alterações. Musculatura mastigatória sem alterações.', default: true },
          { id: 'rm-atmd-2', label: 'Deslocamento Meniscal', text: 'Deslocamento anterior do menisco sem redução (boca fechada).' },
          { id: 'rm-atmd-3', label: 'Sinais Degenerativos', text: 'Sinais de degeneração condilar e/ou da eminência articular.' }
        ]
      },
      {
        id: 'atm-esquerda-rm',
        title: 'ESQUERDA',
        options: [
          { id: 'rm-atme-1', label: 'Normal', text: 'Côndilo mandibular, fossa glenoide e eminência articular temporal com morfologia e sinal normais. Espaço articular preservado. Não há derrame articular. Excursão condiliana satisfatória. Menisco em posição anatômica, com contorno regular e intensidade de sinal preservados, movimentando-se normalmente com a translação condiliana. Tecido retromeniscal sem alterações. Musculatura mastigatória sem alterações.', default: true },
          { id: 'rm-atme-2', label: 'Derrame Articular', text: 'Derrame articular moderado.' }
        ]
      }
    ]
  },
  {
    id: 'rm-cavum',
    name: 'RM Cavum',
    modality: Modality.RM,
    techniqueText: 'Exame realizado sem meio de contraste.', // Assume sem contraste by default unless specified
    sections: [
      {
        id: 'coluna-aerea-rm-cavum',
        title: 'COLUNA AÉREA',
        options: [
          { id: 'rmc-1', label: 'Ampla', text: 'Coluna aérea do cavum ampla.', default: true },
          { id: 'rmc-2', label: 'Hipertrofia Adenoideana', text: 'Hipertrofia adenoideana.' }
        ]
      },
      {
        id: 'estruturas-laterais-rm-cavum',
        title: 'ESTRUTURAS LATERAIS',
        options: [
          { id: 'rmc-3', label: 'Torus e Fossetas Anatômicos', text: 'Torus tubários e fossetas de Rosenmüller com aspecto anatômico.', default: true },
          { id: 'rmc-4', label: 'Massa em Fosseta', text: 'Massa em fosseta de Rosenmüller (avaliar etiologia).' }
        ]
      },
      {
        id: 'espacos-profundos-rm-cavum',
        title: 'ESPAÇOS PROFUNDOS',
        options: [
          { id: 'rmc-5', label: 'Gordura Parafaríngea Preservada', text: 'Gordura parafaríngea preservada.', default: true }
        ]
      },
      {
        id: 'linfonodos-rm-cavum',
        title: 'LINFONODOS',
        options: [
          { id: 'rmc-6', label: 'Ausência', text: 'Não há evidência de linfonodomegalias.', default: true }
        ]
      }
    ]
  },
  {
    id: 'angio-rm-pescoco-cranio',
    name: 'AngioRM Pescoço e Crânio',
    modality: Modality.RM,
    techniqueText: 'Foram obtidas imagens sem a administração de meio de contraste.', // Default for AngioRM
    sections: [
      {
        id: 'troncos-supra-aorticos-rm',
        title: 'TRONCOS SUPRA-AÓRTICOS',
        options: [
          { id: 'tsa-rm-1', label: 'Normal', text: 'Arco aórtico com calibre e opacificação preservados. Troncos supra-aórticos e artérias subclávias com boa opacificação.', default: true }
        ]
      },
      {
        id: 'arterias-cervicais-rm',
        title: 'ARTÉRIAS CERVICAIS',
        options: [
          { id: 'ac-rm-1', label: 'Carótidas Comuns Normais', text: 'Artérias carótidas comuns com calibre e opacificação dentro da normalidade.', default: true },
          { id: 'ac-rm-2', label: 'Bulbos Carotídeos Preservados', text: 'Bulbos carotídeos com calibre e opacificação preservados, sem evidência de estenoses.', default: true },
          { id: 'ac-rm-3', label: 'Carótidas Externas Pervias', text: 'Artérias carótidas externas pérvias, sem evidências de estenoses relevantes ao método.', default: true },
          { id: 'ac-rm-4', label: 'Carótidas Internas Cervicais Normais', text: 'Artérias carótidas internas cervicais com calibre e opacificação dentro da normalidade.', default: true },
          { id: 'ac-rm-5', label: 'Vertebrais Patentes', text: 'Artérias vertebrais patentes, com boa opacificação.', default: true },
          { id: 'ac-rm-6', label: 'Vertebral Dominante D', text: 'Artéria vertebral dominante à direita.' },
          { id: 'ac-rm-7', label: 'Vertebral Dominante E', text: 'Artéria vertebral dominante à esquerda.' }
        ]
      },
      {
        id: 'arterias-intracranianas-rm',
        title: 'ARTÉRIAS INTRACRANIANAS',
        options: [
          { id: 'aic-rm-1', label: 'Normal', text: 'Artérias carótidas internas intracranianas, cerebrais médias e anteriores de curso, calibre e sinal de fluxo preservados.', default: true },
          { id: 'aic-rm-2', label: 'Afilamento A1 D', text: 'Afilamento do segmento A1 da artéria cerebral anterior direita, observando-se bom sinal de fluxo no restante da mesma a partir da comunicante anterior, indicativo de variante anatômica.' },
          { id: 'aic-rm-3', label: 'Afilamento A1 E', text: 'Afilamento do segmento A1 da artéria cerebral anterior esquerda, observando-se bom sinal de fluxo no restante da mesma a partir da comunicante anterior, indicativo de variante anatômica.' },
          { id: 'aic-rm-4', label: 'Basilar e Posteriores Normais', text: 'Há também bom sinal de fluxo nas artérias basilar e cerebrais posteriores.', default: true },
          { id: 'aic-rm-5', label: 'P1 Não Indiv D (Fetal)', text: 'Segmento P1 da artéria cerebral posterior direita não individualizado, observando-se bom sinal de fluxo no restante da mesma a partir da comunicante posterior deste lado, indicativo de variante anatômica (padrão fetal).' },
          { id: 'aic-rm-6', label: 'P1 Não Indiv E (Fetal)', text: 'Segmento P1 da artéria cerebral posterior esquerda não individualizado, observando-se bom sinal de fluxo no restante da mesma a partir da comunicante posterior deste lado, indicativo de variante anatômica (padrão fetal).' }
        ]
      },
      {
        id: 'malformacoes-aneurismas-rm',
        title: 'MALFORMAÇÕES / ANEURISMAS',
        options: [
          { id: 'ma-rm-1', label: 'Ausentes', text: 'Não há evidência de malformações arteriovenosas ou aneurismas.', default: true }
        ]
      },
      {
        id: 'seios-venosos-durais-rm',
        title: 'SEIOS VENOSOS DURAIS',
        options: [
          { id: 'svd-rm-1', label: 'Pérvios', text: 'Principais seios venosos durais pérvios, sem sinais de trombose.', default: true }
        ]
      },
      {
        id: 'nota-encefalo-rm',
        title: 'NOTA',
        options: [
          { id: 'ne-rm-1', label: 'Imagens Complementares Normais', text: 'Nota: as imagens complementares do encéfalo nas sequências FLAIR e difusão não mostram alterações relevantes.', default: true }
        ]
      }
    ]
  },
  {
    id: 'rm-face',
    name: 'RM Face',
    modality: Modality.RM,
    techniqueText: 'Exame realizado sem contraste.',
    sections: [
      {
        id: 'seios-paranasais-rm',
        title: 'SEIOS PARANASAIS',
        options: [
          { id: 'spr-1', label: 'Aspecto Normal', text: 'Seios paranasais com aspecto normal.', default: true }
        ]
      },
      {
        id: 'glandulas-salivares-rm',
        title: 'GLÂNDULAS SALIVARES',
        options: [
          { id: 'gs-1', label: 'Normais', text: 'Glândulas parótidas e submandibulares com dimensões e características de sinal normais. Glândulas sublinguais sem alterações.', default: true }
        ]
      },
      {
        id: 'musculatura-rm',
        title: 'MUSCULATURA',
        options: [
          { id: 'musc-1', label: 'Aspecto Normal', text: 'Grupamentos musculares com aspecto normal.', default: true }
        ]
      },
      {
        id: 'rinofaringe-rm',
        title: 'RINOFARINGE',
        options: [
          { id: 'rin-1', label: 'Coluna Aérea Preservada', text: 'Coluna aérea da rinofaringe preservada.', default: true }
        ]
      },
      {
        id: 'espacos-profundos-rm',
        title: 'ESPAÇOS PROFUNDOS',
        options: [
          { id: 'ep-1', label: 'Preservados', text: 'Espaços mastigatórios, parotídeos, carotídeos, parafaríngeo e prevertebral preservados.', default: true }
        ]
      },
      {
        id: 'linfonodos-face-rm',
        title: 'LINFONODOS',
        options: [
          { id: 'ln-1', label: 'Ausentes', text: 'Não há evidências de linfonodomegalias.', default: true }
        ]
      }
    ]
  },
  {
    id: 'rm-laringe',
    name: 'RM Laringe',
    modality: Modality.RM,
    techniqueText: 'Exame realizado sem contraste.',
    sections: [
      {
        id: 'epiglote-rm',
        title: 'EPIGLOTE',
        options: [
          { id: 'epi-rm-1', label: 'Sem Anormalidades', text: 'Epiglote sem anormalidades.', default: true }
        ]
      },
      {
        id: 'pregas-faringoepigloticas-rm',
        title: 'PREGAS FARINGOEPIGLÓTICAS',
        options: [
          { id: 'pfe-rm-1', label: 'Sem Alterações', text: 'Pregas faringoepiglóticas, glossoepiglótica e ariepiglóticas sem alterações.', default: true }
        ]
      },
      {
        id: 'valeculas-seios-piriformes-rm',
        title: 'VALÉCULAS E SEIOS PIRIFORMES',
        options: [
          { id: 'vsp-rm-1', label: 'Configuração Normal', text: 'Valéculas e seios piriformes com configuração normal.', default: true }
        ]
      },
      {
        id: 'ventriculos-laringeos-rm',
        title: 'VENTRÍCULOS LARÍNGEOS',
        options: [
          { id: 'vl-rm-1', label: 'Aspecto Normal', text: 'Ventrículos laríngeos com aspecto normal.', default: true }
        ]
      },
      {
        id: 'cordas-vocais-rm',
        title: 'CORDAS VOCAIS',
        options: [
          { id: 'cv-rm-1', label: 'Normais', text: 'Cordas vocais verdadeiras com espessura e características de sinal normais.', default: true, exclusiveGroupId: 'cv-group' },
          { id: 'cv-rm-2', label: 'Espessamento', text: 'Espessamento difuso das cordas vocais.', exclusiveGroupId: 'cv-group' },
          { id: 'cv-rm-3', label: 'Imobilidade', text: 'Sinais de imobilidade da corda vocal direita/esquerda.', exclusiveGroupId: 'cv-group' },
        ]
      },
      {
        id: 'comissura-anterior-rm',
        title: 'COMISSURA ANTERIOR',
        options: [
          { id: 'ca-rm-1', label: 'Livre', text: 'Comissura anterior livre.', default: true }
        ]
      },
      {
        id: 'regiao-subglotica-rm',
        title: 'REGIÃO SUBGLÓTICA',
        options: [
          { id: 'rs-rm-1', label: 'Sem Anormalidades', text: 'Região subglótica sem anormalidades.', default: true }
        ]
      },
      {
        id: 'cartilagens-rm',
        title: 'CARTILAGENS',
        options: [
          { id: 'cart-rm-1', label: 'Sem Alterações', text: 'Cartilagens tireoide, cricoide e aritenoides sem alterações.', default: true }
        ]
      },
      {
        id: 'gordura-laringea-rm',
        title: 'GORDURA LARÍNGEA',
        options: [
          { id: 'gl-rm-1', label: 'Preservada', text: 'Gordura pré-epiglótica, paraglótica e paralaríngea preservada.', default: true }
        ]
      },
      {
        id: 'linfonodos-laringe-rm',
        title: 'LINFONODOS',
        options: [
          { id: 'ln-rm-1', label: 'Ausentes', text: 'Não há evidências de linfonodomegalias.', default: true }
        ]
      }
    ]
  },
  {
    id: 'rm-mastoides',
    name: 'RM Mastoides',
    modality: Modality.RM,
    techniqueText: 'Foram obtidas imagens sem meio de contraste.',
    sections: [
      {
        id: 'labirintos-rm',
        title: 'LABIRINTOS',
        options: [
          { id: 'lab-rm-1', label: 'Sem Anormalidades', text: 'Labirintos membranosos sem anormalidades.', default: true }
        ]
      },
      {
        id: 'celulas-mastoides-rm',
        title: 'CÉLULAS DAS MASTÓIDES',
        options: [
          { id: 'cm-rm-1', label: 'Sem Alterações', text: 'Células das mastóides sem alterações ao método.', default: true }
        ]
      },
      {
        id: 'condutos-auditivos-internos-rm',
        title: 'CONDUTOS AUDITIVOS INTERNOS',
        options: [
          { id: 'cai-rm-1', label: 'Simétricos', text: 'Condutos auditivos internos simétricos.', default: true }
        ]
      },
      {
        id: 'pares-cranianos-rm',
        title: 'VII E VIII PARES CRANIANOS',
        options: [
          { id: 'pc-rm-1', label: 'Normais', text: 'VII e VIII pares cranianos com espessura e sinal normais.', default: true }
        ]
      },
      {
        id: 'cisternas-pontocerebelares-rm',
        title: 'CISTERNAS DOS ÂNGULOS PONTOCEREBELARES',
        options: [
          { id: 'cap-rm-1', label: 'Livres', text: 'Cisternas dos ângulos pontocerebelares livres.', default: true }
        ]
      }
    ]
  },
  {
    id: 'rm-orbitas',
    name: 'RM Órbitas',
    modality: Modality.RM,
    techniqueText: 'Exame realizado sem contraste.',
    sections: [
      {
        id: 'globos-oculares-rm',
        title: 'GLOBOS OCULARES',
        options: [
          { id: 'go-rm-1', label: 'Normais', text: 'Globos oculares com topogragia, forma, dimensões e intensidade de sinal normais. Câmaras anterior e posterior com aspecto normal.', default: true }
        ]
      },
      {
        id: 'cristalinos-rm',
        title: 'CRISTALINOS',
        options: [
          { id: 'cris-rm-1', label: 'Posição Habitual', text: 'Cristalinos em posição habitual.', default: true }
        ]
      },
      {
        id: 'nervos-opticos-rm',
        title: 'NERVOS ÓPTICOS',
        options: [
          { id: 'no-rm-1', label: 'Normais', text: 'Nervos óticos com calibre, trajeto e sinal normais.', default: true }
        ]
      },
      {
        id: 'musculatura-extrinseca-rm',
        title: 'MUSCULATURA EXTRÍNSECA',
        options: [
          { id: 'me-rm-1', label: 'Anatômica', text: 'Musculatura extrínseca com aspecto anatômico.', default: true }
        ]
      },
      {
        id: 'gordura-intraconal-extraconal-rm',
        title: 'GORDURA INTRACONAL E EXTRACONAL',
        options: [
          { id: 'gie-rm-1', label: 'Homogênea', text: 'Gordura intraconal e extraconal homogênea.', default: true }
        ]
      },
      {
        id: 'glandulas-lacrimais-rm',
        title: 'GLÂNDULAS LACRIMAIS',
        options: [
          { id: 'gl-rm-1', label: 'Aspecto Preservado', text: 'Glândulas lacrimais de aspecto preservado.', default: true }
        ]
      },
      {
        id: 'regioes-presseptais-rm',
        title: 'REGIÕES PRESSEPTAIS',
        options: [
          { id: 'rp-rm-1', label: 'Sem Alterações', text: 'Regiões presseptais sem alterações.', default: true }
        ]
      },
      {
        id: 'ductos-sacos-lacrimais-rm',
        title: 'DUCTOS E SACOS LACRIMAIS',
        options: [
          { id: 'dsl-rm-1', label: 'Aspecto Anatômico', text: 'Ductos nasolacrimais e sacos lacrimais de aspecto anatômico.', default: true }
        ]
      },
      {
        id: 'estrutura-ossea-rm-orbitas',
        title: 'ESTRUTURA ÓSSEA',
        options: [
          { id: 'eo-rm-1', label: 'Sem Alterações Evidentes', text: 'Estrutura óssea sem alterações evidentes.', default: true }
        ]
      },
      {
        id: 'lesoes-expansivas-rm-orbitas',
        title: 'LESÕES EXPANSIVAS',
        options: [
          { id: 'le-rm-1', label: 'Ausentes', text: 'Não há evidência de lesões expansivas.', default: true }
        ]
      }
    ]
  },
  {
    id: 'rm-pescoco',
    name: 'RM Pescoço',
    modality: Modality.RM,
    techniqueText: 'Exame realizado sem contraste venoso.',
    sections: [
      {
        id: 'glandulas-submandibulares-rm',
        title: 'GLÂNDULAS SUBMANDIBULARES',
        options: [
          { id: 'gsm-rm-1', label: 'Normais', text: 'Glândulas submandibulares com dimensões e características de sinal normais.', default: true }
        ]
      },
      {
        id: 'tireoide-rm',
        title: 'TIREOIDE',
        options: [
          { id: 'tire-rm-1', label: 'Normal', text: 'Tireoide em posição habitual, com dimensões e contorno normais.', default: true }
        ]
      },
      {
        id: 'estruturas-faringe-laringe-rm',
        title: 'ESTRUTURAS DA FARINGE E LARINGE',
        options: [
          { id: 'efl-rm-1', label: 'Sem Alterações', text: 'Estruturas da faringe e laringe sem alterações.', default: true }
        ]
      },
      {
        id: 'gordura-parafaringea-paralaringea-rm',
        title: 'GORDURA PARAFARÍNGEA E PARALARÍNGEA',
        options: [
          { id: 'gpp-rm-1', label: 'Preservada', text: 'Gordura parafaríngea e paralaríngea preservada.', default: true }
        ]
      },
      {
        id: 'traqueia-esofago-cervical-rm',
        title: 'TRAQUEIA E ESÔFAGO CERVICAL',
        options: [
          { id: 'tec-rm-1', label: 'Sem Anormalidades Expressivas', text: 'Traqueia e esôfago cervical sem anormalidades expressivas.', default: true }
        ]
      },
      {
        id: 'linfonodomegalias-pescoco-rm',
        title: 'LINFONODOMEGALIAS',
        options: [
          { id: 'lnp-rm-1', label: 'Ausentes', text: 'Não há evidências de linfonodomegalias.', default: true }
        ]
      },
      {
        id: 'planos-musculares-pescoco-rm',
        title: 'PLANOS MUSCULARES',
        options: [
          { id: 'pm-rm-1', label: 'Preservados', text: 'Planos musculares preservados.', default: true }
        ]
      }
    ]
  },
  {
    id: 'rm-ombro-padrao',
    name: 'RM Ombro (Padrão)',
    modality: Modality.RM,
    techniqueText: 'Realizadas sequências multiplanares com ponderações T1, T2 e STIR.',
    sections: [
        {
            id: 'manguito-rotador-rm',
            title: 'MANGUITO ROTADOR',
            options: [
                { id: 'mr-1', label: 'Íntegro', text: 'Tendões do manguito rotador (supraespinhal, infraespinhal, subescapular e redondo menor) íntegros.', default: true },
                { id: 'mr-2', label: 'Tendinopatia Supra', text: 'Sinais de tendinopatia do supraespinhal.' },
                { id: 'mr-3', label: 'Rotura Parcial Supra', text: 'Rotura parcial do tendão supraespinhal.' }
            ]
        },
        {
            id: 'labrum-glenoide-rm',
            title: 'LABRUM GLENOIDAL',
            options: [
                { id: 'lg-1', label: 'Íntegro', text: 'Labrum glenoidal íntegro.', default: true },
                { id: 'lg-2', label: 'Lesão SLAP', text: 'Lesão do tipo SLAP.' }
            ]
        },
        {
            id: 'articulacao-glenoumeral-rm',
            title: 'ARTICULAÇÃO GLENOUMERAL',
            options: [
                { id: 'ag-1', label: 'Normal', text: 'Espaço articular glenoumeral preservado.', default: true }
            ]
        }
    ]
  },
  {
    id: 'rm-quadril-padrao',
    name: 'RM Quadril (Padrão)',
    modality: Modality.RM,
    techniqueText: 'Realizadas sequências multiplanares com ponderações T1, T2 e STIR.',
    sections: [
        {
            id: 'cabeca-femoral-rm',
            title: 'CABEÇA FEMORAL',
            options: [
                { id: 'cf-1', label: 'Normal', text: 'Cabeças femorais com morfologia e sinal normais. Ausência de edema ósseo.', default: true },
                { id: 'cf-2', label: 'Edema Ósseo', text: 'Edema ósseo na cabeça femoral direita.' }
            ]
        },
        {
            id: 'labrum-acetabular-rm',
            title: 'LABRUM ACETABULAR',
            options: [
                { id: 'la-1', label: 'Íntegro', text: 'Labrum acetabular íntegro.', default: true },
                { id: 'la-2', label: 'Rotura', text: 'Rotura do labrum acetabular anterossuperior.' }
            ]
        },
        {
            id: 'articulacao-coxofemoral-rm',
            title: 'ARTICULAÇÃO COXOFEMORAL',
            options: [
                { id: 'ac-1', label: 'Normal', text: 'Espaço articular coxofemoral preservado.', default: true }
            ]
        }
    ]
  },
  {
    id: 'rm-punho-padrao',
    name: 'RM Punho (Padrão)',
    modality: Modality.RM,
    techniqueText: 'Realizadas sequências multiplanares com ponderações T1, T2 e STIR.',
    sections: [
        {
            id: 'ossos-carpo-rm',
            title: 'OSSOS DO CARPO',
            options: [
                { id: 'oc-1', label: 'Normais', text: 'Ossos do carpo com alinhamento e sinal normais.', default: true },
                { id: 'oc-2', label: 'Edema Escafoide', text: 'Edema ósseo no polo proximal do escafoide (fratura?).' }
            ]
        },
        {
            id: 'ligamentos-carpo-rm',
            title: 'LIGAMENTOS DO CARPO',
            options: [
                { id: 'lc-1', label: 'Íntegros', text: 'Ligamentos intrínsecos e extrínsecos do carpo íntegros.', default: true },
                { id: 'lc-2', label: 'Lesão Escafo-Semilunar', text: 'Lesão do ligamento escafo-semilunar.' }
            ]
        },
        {
            id: 'tendões-punho-rm',
            title: 'TENDÕES',
            options: [
                { id: 'tp-1', label: 'Normais', text: 'Tendões flexores e extensores íntegros.', default: true },
                { id: 'tp-2', label: 'Tenossinovite', text: 'Sinais de tenossinovite dos extensores do punho.' }
            ]
        }
    ]
  },
  {
    id: 'rm-tornozelo-padrao',
    name: 'RM Tornozelo (Padrão)',
    modality: Modality.RM,
    techniqueText: 'Realizadas sequências multiplanares com ponderações T1, T2 e STIR.',
    sections: [
        {
            id: 'ligamentos-tornozelo-rm',
            title: 'LIGAMENTOS',
            options: [
                { id: 'lt-1', label: 'Íntegros', text: 'Ligamentos colaterais lateral e medial íntegros.', default: true },
                { id: 'lt-2', label: 'Rotura LFTa', text: 'Rotura do ligamento fibulotalar anterior.' }
            ]
        },
        {
            id: 'tendões-tornozelo-rm',
            title: 'TENDÕES',
            options: [
                { id: 'tt-1', label: 'Normais', text: 'Tendões fibulares, tibial posterior e flexor longo do hálux íntegros.', default: true },
                { id: 'tt-2', label: 'Tendinopatia Aquiles', text: 'Sinais de tendinopatia do tendão calcâneo (Aquiles).' }
            ]
        },
        {
            id: 'osso-tornozelo-rm',
            title: 'OSSOS DO TORNOZELO',
            options: [
                { id: 'ot-1', label: 'Normais', text: 'Ossos do tornozelo com sinal medular normal.', default: true }
            ]
        }
    ]
  },
  {
    id: 'rm-coluna-cervical-padrao',
    name: 'RM Coluna Cervical (Padrão)',
    modality: Modality.RM,
    techniqueText: 'Realizadas sequências sagitais (T1, T2, STIR) e axiais (T2).',
    sections: [
        {
            id: 'alinhamento-cervical-rm',
            title: 'ALINHAMENTO',
            options: [
                { id: 'ac-rm-1', label: 'Preservado', text: 'Alinhamento vertebral preservado, com lordose fisiológica mantida.', default: true },
            ]
        },
        {
            id: 'corpos-vertebrais-cervical-rm',
            title: 'CORPOS VERTEBRAIS',
            options: [
                { id: 'cvc-rm-1', label: 'Normais', text: 'Corpos vertebrais com altura e sinal medular normais.', default: true },
            ]
        },
        {
            id: 'discos-cervical-rm',
            title: 'DISCOS INTERVERTEBRAIS',
            options: [
                { id: 'dic-rm-1', label: 'Sem Hérnia', text: 'Ausência de protrusões ou hérnias discais significativas.', default: true },
                { id: 'dic-rm-2', label: 'Protusão C5-C6', text: 'Protusão discal póstero-central em C5-C6.' }
            ]
        },
        {
            id: 'canal-cervical-rm',
            title: 'CANAL VERTEBRAL',
            options: [
                { id: 'cc-rm-1', label: 'Amplitude Normal', text: 'Canal vertebral com amplitude preservada. Medula espinhal sem alterações intrínsecas.', default: true }
            ]
        }
    ]
  },
  {
    id: 'rm-coluna-toracica-padrao',
    name: 'RM Coluna Torácica (Padrão)',
    modality: Modality.RM,
    techniqueText: 'Realizadas sequências sagitais (T1, T2, STIR) e axiais (T2).',
    sections: [
        {
            id: 'alinhamento-toracica-rm',
            title: 'ALINHAMENTO',
            options: [
                { id: 'at-rm-1', label: 'Preservado', text: 'Alinhamento vertebral preservado, com cifose fisiológica mantida.', default: true },
            ]
        },
        {
            id: 'corpos-toracica-rm',
            title: 'CORPOS VERTEBRAIS',
            options: [
                { id: 'ct-rm-1', label: 'Normais', text: 'Corpos vertebrais com altura e sinal medular normais.', default: true },
                { id: 'ct-rm-2', label: 'Fratura T12', text: 'Fratura por compressão em T12.' }
            ]
        },
        {
            id: 'discos-toracica-rm',
            title: 'DISCOS INTERVERTEBRAIS',
            options: [
                { id: 'dit-rm-1', label: 'Sem Hérnia', text: 'Ausência de protrusões ou hérnias discais significativas.', default: true },
            ]
        },
        {
            id: 'canal-toracica-rm',
            title: 'CANAL VERTEBRAL',
            options: [
                { id: 'ca-rm-1', label: 'Amplitude Normal', text: 'Canal vertebral com amplitude preservada. Medula espinhal sem alterações intrínsecas.', default: true }
            ]
        }
    ]
  },
  {
    id: 'rm-pelve-feminina',
    name: 'RM Pelve (Feminina)',
    modality: Modality.RM,
    techniqueText: 'Realizadas sequências multiplanares com ponderações T1, T2 e supressão de gordura. Bexiga em boa repleção.',
    sections: [
        {
            id: 'utero-rm',
            title: 'ÚTERO',
            options: [
                { id: 'ur-1', label: 'Normal', text: 'Útero em AVF, com dimensões e sinal preservados. Zonas juncionais preservadas.', default: true },
                { id: 'ur-2', label: 'Mioma', text: 'Mioma intramural em fundo uterino, medindo [...] cm.' }
            ]
        },
        {
            id: 'ovarios-rm',
            title: 'OVÁRIOS',
            options: [
                { id: 'ov-rm-1', label: 'Normais', text: 'Ovários com morfologia e sinal normais. Folículos de aspecto fisiológico.', default: true },
                { id: 'ov-rm-2', label: 'Cisto Endometrioma', text: 'Cisto com hipersinal em T1 e T2 no ovário direito, sugestivo de endometrioma.' }
            ]
        },
        {
            id: 'fundo-saco-rm',
            title: 'FUNDO DE SACO',
            options: [
                { id: 'fs-rm-1', label: 'Ausente', text: 'Ausência de líquido livre no fundo de saco posterior.', default: true }
            ]
        }
    ]
  },
  {
    id: 'rm-pelve-masculina',
    name: 'RM Pelve (Masculina)',
    modality: Modality.RM,
    techniqueText: 'Realizadas sequências multiplanares com ponderações T1, T2 e difusão. Bexiga em boa repleção.',
    sections: [
        {
            id: 'prostata-rm',
            title: 'PRÓSTATA',
            options: [
                { id: 'pr-1', label: 'Normal', text: 'Próstata com dimensões e sinal normais. Zonas periférica e transicional preservadas.', default: true },
                { id: 'pr-2', label: 'Nódulo PI-RADS 4', text: 'Nódulo com restrição à difusão e baixo sinal em T2 na zona periférica, (PI-RADS 4).' }
            ]
        },
        {
            id: 'vesiculas-seminais-rm',
            title: 'VESÍCULAS SEMINAIS',
            options: [
                { id: 'vs-1', label: 'Normais', text: 'Vesículas seminais com morfologia e sinal normais.', default: true }
            ]
        }
    ]
  },
  {
    id: 'colangio-rm',
    name: 'ColangioRM',
    modality: Modality.RM,
    techniqueText: 'Realizadas sequências de colangiografia com supressão de gordura e ponderações T1 e T2 axiais.',
    sections: [
        {
            id: 'vias-biliares-rm',
            title: 'VIAS BILIARES',
            options: [
                { id: 'vb-rm-1', label: 'Não Dilatadas', text: 'Vias biliares intra e extra-hepáticas não dilatadas. Colédoco de calibre normal.', default: true },
                { id: 'vb-rm-2', label: 'Dilatação Biliar', text: 'Dilatação das vias biliares intra-hepáticas.' },
                { id: 'vb-rm-3', label: 'Cálculo Coledociano', text: 'Defeito de enchimento em colédoco distal (cálculo).' }
            ]
        },
        {
            id: 'ducto-pancreatico-rm',
            title: 'DUCTO PANCREÁTICO',
            options: [
                { id: 'dp-rm-1', label: 'Normal', text: 'Ducto pancreático principal de calibre normal.', default: true },
            ]
        }
    ]
  },
  {
    id: 'tc-abdome-total-hepatopatia-cronica',
    name: 'TC Abdome Total - Protocolo Hepatopatia Crônica',
    modality: Modality.TC,
    techniqueText: 'Os cortes tomográficos computadorizados foram obtidos no plano axial com a injeção do meio de contraste iodado, em aparelho multidetectores. Volumetria hepática.',
    sections: [
      {
        id: 'informacoes-clinicas',
        title: 'INFORMAÇÕES CLÍNICAS',
        options: [
          { id: 'ic-1', label: 'Controle de tratamento de CHC.', text: 'Informações Clínicas:\n- Controle de tratamento de CHC.' }
        ]
      },
      {
        id: 'achados-gerais-hepatopatia',
        title: 'ACHADOS',
        options: [
          { id: 'ag-1', label: 'Rastreamento de lesões em pacientes com risco de desenvolvimento de CHC.', text: 'Rastreamento de lesões em pacientes com risco de desenvolvimento de CHC.' }
        ]
      },
      {
        id: 'figado-hepatopatia',
        title: 'FÍGADO',
        options: [
          { id: 'fh-1', label: 'Atenuação perfusional', text: 'Fígado: Alteração perfusional', exclusiveGroupId: 'figado-h-group' },
          { id: 'fh-2', label: 'Aumento', text: 'Fígado: Aumentado', exclusiveGroupId: 'figado-h-group' },
          { id: 'fh-3', label: 'Reduzido', text: 'Fígado: Reduzido', exclusiveGroupId: 'figado-h-group' },
          { id: 'fh-4', label: 'Hepatopatia Crônica', text: 'Fígado: Hepatopatia Crônica', exclusiveGroupId: 'figado-h-group' }
        ]
      },
      {
        id: 'hipertensao-portal',
        title: 'HIPERTENSÃO PORTAL',
        options: [
          { id: 'hp-1', label: 'Sinais de hipertensão portal', text: 'Hipertensão portal: Sinais de hipertensão portal caracterizados por: Aumento do calibre das veias porta e mesentérica superior. Circulação colateral com varizes paraesofageanas e perigástricas. Esplenomegalia discreta. Pequena ascite. Anastomose espontânea' }
        ]
      },
      {
        id: 'trombose-hepatopatia',
        title: 'TROMBOSE',
        options: [
          { id: 'th-1', label: 'Restante da vasculatura hepática', text: 'Trombose: Restante da vasculatura hepática' }
        ]
      },
      {
        id: 'linfonodos-hepatopatia',
        title: 'LINFONODOS',
        options: [
          { id: 'lh-1', label: 'Inespecífico', text: 'Linfonodos: aumentados em número, inespecíficos, embora sejam comuns em associação a hepatopatia crônica. Medem até 1,0 cm no menor eixo.', exclusiveGroupId: 'linfonodos-h-group' },
          { id: 'lh-2', label: 'Secundário', text: 'Linfonodos: linfonodomegalias de aspecto morfológico suspeito para acometimento neoplásico secundário. Medem até 10,0 cm no menor eixo.', exclusiveGroupId: 'linfonodos-h-group' },
          { id: 'lh-3', label: 'Ausência', text: 'Linfonodos: Ausência de linfonodomegalias.', exclusiveGroupId: 'linfonodos-h-group', default: true }
        ]
      },
      {
        id: 'lesoes-distancia-hepatopatia',
        title: 'LESÕES A DISTÂNCIA',
        options: [
          { id: 'ldh-1', label: 'Não identificadas', text: 'Lesões à distância: não identificadas neste exame.', default: true },
          { id: 'ldh-2', label: 'Lesões Nodulares', text: 'Lesões à distância: Lesões nodulares não calcificadas no parênquima pulmonar, medindo até 0,8 cm, no parênquima hepático, medindo até 0,8 cm, nas estruturas ósseas, medindo até 0,8 cm, medindo até 0,8 cm e peritoneais, medindo até 0,8 cm, sugerindo implantes neoplásicos secundários.' }
        ]
      },
      {
        id: 'demais-achados',
        title: 'DEMAIS ACHADOS',
        options: [
          { id: 'da-1', label: 'Tórax Normal', text: 'Tórax:\nParênquima pulmonar de atenuação preservada.\nEspaços pleurais virtuais.\nEstruturas mediastinais preservadas.\nAusência de linfonodomegalias mediastinais.' },
          { id: 'da-2', label: 'Abdome/Pelve Normal', text: 'Abdome/Pelve:\nFígado de forma habitual, contornos regulares e dimensões normais. Parênquima com coeficientes de atenuação usuais.\nPâncreas de forma, contornos, dimensões e coeficientes de atenuação conservados.\nBaço de forma, contornos, dimensões e coeficientes de atenuação normais.\nBexiga com repleção parcial, sem alterações significativas ao método.' }
        ]
      }
    ]
  }
];