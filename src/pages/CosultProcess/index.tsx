import { Card, CardHeader } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import "./style.css"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

import axios from "axios";
import { useState } from "react";
import type { ProcessData } from "@/services/interfaces";


function ConsultProcess() {

  const [process, setProcess] =  useState<ProcessData | null>(null);
  const [selected, setSelected] = useState<{ customer: string; process: string } | null>(null);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const processList = [
    {
      customer: "Woodswine Distribuição e Comércio de vinhos LTDA",
      process: "6044.2025/0007433-5",
      status: 1
    },
    {
      customer: "RMR COMPANY.IMP.EXP.AUTO PEÇAS LTDA",
      process: "6044.2024/0007234-0",
      status: 1
    }
  ]
  
  
  const findProcess = async (processNumber : string) => {
    setLoading(true);
    try {
      const url = import.meta.env.VITE_BACKEND_BASE_URL+`/proccess/${processNumber.replace(/[^a-zA-Z0-9]/g, '')}`;
      const response = await axios.get(url);
      setProcess(response.data);
    } catch (error) {
      console.error("Erro ao consultar o processo:", error);
      setProcess(null);
    } finally {
      setLoading(false);
    }
  }

  const handleConsult = async (item: { customer: string; process: string }) => {
    setSelected(item);
    await findProcess(item.process);
    setOpen(true);
  }

  return (

    <section>
      <Card className="w-full max-w-4xl table-consult">

        <CardHeader>
          <h1 className='text-xl font-bold'>
            Lista de Processos
          </h1>
        </CardHeader>

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="text-center">Cliente</TableHead>
              <TableHead className="text-center">Processo</TableHead>
              <TableHead className="text-center">Status</TableHead>
              <TableHead className="text-right"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {processList.map(item => (
              <TableRow key={item.process + item.customer}>
              <TableCell className="text-start pl-16">{item.customer}</TableCell>
              <TableCell className="text-center">{item.process}</TableCell>
              <TableCell className="text-center">{item.status === 1 ? 'Em aberto' : 'Finalizado'}</TableCell>
              <TableCell className="text-right">
                <div className="cursor-pointer mx-5 border-2 py-1 px-2 rounded-2xl text-center hover:bg-emerald-600" onClick={() => handleConsult(item)}>
                  consultar
                </div>
              </TableCell>
            </TableRow>
            ))}
          </TableBody>
        </Table>

        <Dialog open={loading}>
          <DialogContent showCloseButton={false} className="d-flex align-center justify-center">
            <img src="https://media.tenor.com/2BLI5EO7yVAAAAAm/loading-image.webp" width={50}/>
          </DialogContent>
        </Dialog>

        <Dialog open={open} onOpenChange={(val) => { setOpen(val); if (!val) { setProcess(null); setSelected(null); } }}>
          <DialogContent className="d-flex align-center justify-center text-white">
            <DialogHeader>
              <DialogTitle className="m-auto">{selected?.customer}</DialogTitle>
              <DialogDescription className="m-auto text-[#c3c3c3]">
                Detalhes do processo {selected?.process}
              </DialogDescription>
            </DialogHeader>

            {loading ? (
              <p>Carregando...</p>
            ) : process ? (
              <div>
                <p className="font-bold mt-4">Assuntos do Processo:</p>
                <ul className="list-disc list-inside mb-4">
                  {process.Processos.assuntos.map((assunto, index) => (
                    <li key={index}>{assunto.descricao}</li>
                  ))}
                </ul>

                <p className="font-bold mt-4">Motivo do Processo:</p>
                <div>{process.Processos.MotivoProcesso || ' Não Informado'}</div>

                <p className="font-bold mt-4">Documentos do Processo:</p>
                <ul className="list-disc list-inside mb-4">
                  {process.Processos.documentos.map((documento, index) => (
                    <li key={index}>
                      <a
                        href={
                          (() => {
                            const match = documento.linkAcessoDE.match(/href='([^']+)'/);
                            return match ? match[1] : "#";
                          })()
                        }
                        target="_blank"
                        className="text-blue-300 underline"
                      >
                        {documento.nomeSerie} - {documento.dataInformacoes} 
                      </a>
                    </li>
                  ))}
                </ul>

                <p className="font-bold mt-4">Tipo de Processo:</p>
                <div>{process.Processos.tipoProcedimento.Nome} - {process.Processos.tipoProcedimento.IdTipoProcedimento}</div>  

                <p className="font-bold mt-4">Último Andamento:</p>
                <div>{process.Processos.UltimoAndamento.NomeCompleto} ({process.Processos.UltimoAndamento.Sigla})</div>
              </div>
              
            ) : (
              <p className="text-sm text-[#c3c3c3]">Sem dados do processo</p>
            )}
          </DialogContent>
        </Dialog>

      </Card>
    </section>

  )
}

export default ConsultProcess;