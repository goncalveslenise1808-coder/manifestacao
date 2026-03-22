import {ReactNode} from 'react';
import {EquivalenciaProvider} from "@/components/templates/equivalencia/pedido/context/EquivalenciaContext";
import NotFound from "@/components/NotFound/notFound";

export const dynamic = "force-dynamic";

export default async function SolicitacoesLayout({
                                                     children,
                                                 }: {
    children: ReactNode;
}) {

    const user = await getCachedMyAccount();

    const data = await getDataEquivalencia({
        pessoa_id: user?.pessoa_info?.id,
    });
    if (!data) return <NotFound/>;

    return (
        <EquivalenciaProvider
            user={user}
            data={data}
        >
            {children}
        </EquivalenciaProvider>
    );
}


export type Processo = {
  id: number;
  numero: string;
  app_dad: "sgf" | "equiv";
  pessoa_id: number;
  entidade_nif: string;
  tipo: "MANIFESTACAO_INTERESSE" | "PEDIDO_EQUIV" | "PEDIDO_RVCC";
  titulo: string;
  descricao: string;
  entidade: string;
  percentagem: number | string;
  data_inicio: string;
  data_fim: string;
  data_fim_previsto: string;
  etapa_atual: string;
  estado: string;
  estado_desc: string;

  detalhes: Record<string, string | null>;

  eventos: {
    titulo: string;
    descricao: string;
    data: string;
    items: Record<string, any>;
  }[];

  anexos: {
    titulo: string;
    datetime: string;
    url: string | null;
    input: boolean;
  }[];

  comunicacoes: {
    id: number;
    titulo: string;
    datetime: string;
    descricao: string;
    urls: {
      titulo: string;
      url: string;
      target: "SELF" | "NOVA_ABA" | "MODAL";
    }[];
  }[];
};

export async function getDataEquivalencia(): Promise<Processo[]> {
  return [
    {
      id: 0,
      numero: "4321",
      app_dad: "sgf",
      pessoa_id: 126,
      entidade_nif: "200494821",
      tipo: "MANIFESTACAO_INTERESSE",
      titulo: "Retificação de Manifestação de Interesse",
      descricao: "Manifestação de Interesse",
      entidade: "",
      percentagem: "",
      data_inicio: "2026-03-20T20:13:58.725457",
      data_fim: "",
      data_fim_previsto: "",
      etapa_atual: "CORRECAO",
      estado: "PENDENTE",
      estado_desc: "Pendente",

      detalhes: {
        "Serviço": "Manifestação de Interesse",
        "Requerente": "Silvânia Patrícia Lopes Correia",
        "EMAIL": "correiasilvania19982017@gmail.com",
      },

      eventos: [
        {
          titulo: "Manifestação enviada para retificação",
          descricao: "",
          data: "2026-03-20 20:13:58",
          items: {},
        },
      ],

      anexos: [],

      comunicacoes: [],
    },
  ];
}

export type MyAccount = {
  id: number;
  status: string;
  email: string;
  name: string;
  pessoa: {
    id: number;
    nome: string;
    documento: string;
    tipoDocumento: string;
    dataNascimento: string;
    nomeMae: string;
    nomePai: string;
    sexo: string;
    estadoCivil: string;
    nif: string;
    nacionalidade: string;
    naturalidade: string;
    concelho: string;
    ilha: string;
    bairro: string;
    telefone: string;
    foto: string;
  };
};

export const getCachedMyAccount = cache(async (): Promise<MyAccount> => {
  return {
    id: 42,
    status: "ATIVO",
    email: "kevinjunior.cv@gmail.com",
    name: "Kevin Junior Lopes Barbosa Sousa",
    pessoa: {
      id: 126,
      nome: "Kevin Junior Lopes Barbosa Sousa",
      documento: "19950731M001J",
      tipoDocumento: "CNI",
      dataNascimento: "1995-07-31",
      nomeMae: "Isaurinda Lopes Barbosa",
      nomePai: "Domingos Borges Sousa",
      sexo: "Masculino",
      estadoCivil: "Solteiro(a)",
      nif: "143292200",
      nacionalidade: "CABO VERDE",
      naturalidade: "CABO VERDE",
      concelho: "PRAIA",
      ilha: "SANTIAGO",
      bairro: "Praia",
      telefone: "5978254",
      foto: "https://sniacapps.gov.cv/sniac_prod/SNIAC.IGRP_PORTAL.download_file_img_bio?p_tipo_doc=1&p_id_pessoa=1995073103316&p_id_tp_imagem=1&p_id_documento=83801040",
    },
  };
});