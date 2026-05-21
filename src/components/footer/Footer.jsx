import { footerColumns } from '../../data/data';
import './Footer.css';
import LinksFooter from './linksFooter/LinksFooter';

export default function Footer(){
    return (
        <footer className='footer'>
            <div className='footer-text'>
                <p>1. Testes conduzidos pela Apple em julho de 2025 usando AirPods Pro 3 emparelhados com iPhone 16 com firmware dos AirPods em versão preliminar e iOS 26. A redução de ruído foi testada de acordo com a norma IEC 60268-24. A comparação foi feita com os fones de ouvido sem fio intra-auriculares mais vendidos disponíveis no mercado no momento dos testes. O desempenho depende das configurações do aparelho, do ambiente e de vários outros fatores.</p>

                <p>É preciso ter uma assinatura do Apple TV. Aplicam-se outros <a href="#">termos</a> e restrições.</p>

                <p>Os recursos estão sujeitos a mudanças. Alguns recursos, apps e serviços podem não estar disponíveis em todas as regiões ou idiomas.</p>
            </div>
            <div className='footer-columns'>
                {
                    footerColumns.map((column) => {
                        return(
                            <div className='section-container' key={column.id}>
                                {
                                    column.sections.map((section) => {
                                        return (
                                            <LinksFooter
                                                key={section.titulo}
                                                titulo={section.titulo}
                                                itens={section.itens}
                                            />
                                        )
                                    })
                                }
                            </div>
                    )})
                }
            </div>
            <div className='footer-text'>
                <p>Outras formas de comprar: <a href="#">encontre uma Apple Store</a> ou <a href="#">revendedor Apple</a> na sua região. Ou ligue para <a href="#">0800-761-0867</a>. Rua Leopoldo Couto de Magalhães Jr., 700, 7º andar, Itaim Bibi. São Paulo, SP. CEP: 04542-000..</p>
                <p>Os Serviços de Mídia da Apple são fornecidos pela Apple Services LATAM LLC.</p>
            </div>
            <div className='copy'>
                <div>
                    <p>Copyright © 2026 Apple Inc. Todos os direitos reservados. Apple Computer Brasil Ltda. CNPJ: 00.623.904/0003-35</p>
                    <span className='terms'>
                        <a href="#">Política de Privacidade</a>
                        <a href="#">Política de Vendas</a>
                        <a href="#">Avisos Legais</a>
                        <a href="#">Mapa do Site</a>
                    </span>
                </div>
                
                <div>
                    <a href="#">Brasil</a>
                </div>
                
            </div>
        </footer>
    )
}