import { Button } from "@/components/ui/button";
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
import axios from "axios";


function ConsultProcess() {

  const processList = [
    {
      customer: "empresa 1",
      process: "6044.2025/0009040-3",
      status: 1
    },
    {
      customer: "empresa 2",
      process: "6044.2024/0008547-5",
      status: 1
    }
  ]
  
  
  const findProcess = async (processNumber : string) => {


    await axios.post("https://processos.prefeitura.sp.gov.br/Forms/consultarProcessos.aspx/CarregaDadosPorNumero", {
      "pstrNumProcesso": processNumber
    }, {
      headers: {
        "Content-Type": "aapplication/json",
        "Accept": "*/*",
      }
    }).then(response => {
      console.log(response.data);
    }).catch(error => {
      console.error("Erro ao consultar o processo:", error);
    });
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
              <TableCell className="text-center">{item.customer}</TableCell>
              <TableCell className="text-center">{item.process}</TableCell>
              <TableCell className="text-center">{item.status === 1 ? 'Em aberto' : 'Finalizado'}</TableCell>
              <TableCell className="text-right">
                <Button className="cursor-pointer bg-green-800" onClick={() => findProcess(item.process)}>
                  consultar
                </Button>
              </TableCell>
            </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </section>

  )
}

export default ConsultProcess;