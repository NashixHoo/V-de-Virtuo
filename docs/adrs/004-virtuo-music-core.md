# ADR-004: Arquitetura do VIRTUO MUSIC CORE (Motor Musical e Áudio)

## Contexto
O VIRTUO necessita de um núcleo musical centralizado (*Music Core*) para evitar duplicação de lógica teórica e processamento de áudio entre ferramentas como o afinador, metrônomo, escalas e criador de acordes.

## Problema
Como implementar detecção de pitch em tempo real e temporização estável para metrônomo sem sobrecarregar a interface ou introduzir latência excessiva nos navegadores web e dispositivos móveis?

## Decisão
Criar o **VIRTUO MUSIC CORE** utilizando:
1. **Music Theory Engine:** Funções determinísticas puras para conversão de frequências, números MIDI ($f = 440 \times 2^{(n-69)/12}$), escalas e acordes.
2. **Audio Engine Manager:** Gerenciador centralizado da Web Audio API com autocorrelação para afinador cromático e agendamento preciso para o metrônomo.
3. **Isolamento de Domínio:** A lógica musical e de processamento de sinal opera de forma independente dos componentes visuais de React.

## Consequências
- **Positivas:** Alta precisão teórica, reutilização completa entre módulos futuros (Learn, Library, Create, Band), baixo acoplamento e gerenciamento seguro de recursos de microfone.
- **Negativas:** Requer atenção à compatibilidade de permissões de mídia dos navegadores modernos.
