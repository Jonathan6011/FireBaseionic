import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DataService, Item } from '../../services/data';
import { LoadingController, ToastController } from '@ionic/angular';

@Component({
  selector: 'app-page-detail',
  templateUrl: './page-detail.page.html',
  styleUrls: ['./page-detail.page.scss'],
})
export class ItemDetailPage implements OnInit {

  // Declara a propriedade 'item' do tipo Item, inicializada com valores vazios.
  // Essa propriedade será usada para vincular os dados do formulário (nome e descrição).
  item: Item = {
    name: '',
    description: '',
    createdAt:0

  };

  // Declara 'itemId' que pode ser uma string ou null. Armazenará o ID do item se estivermos editando.
  itemId: string | null = null;

  // Indica se a tela está criando um novo item (true) ou editando um existente (false).
  isNewItem = true;

  constructor(
    private route: ActivatedRoute,
    private dataService: DataService,
    private router: Router,
    private loadingController: LoadingController,
    private toastController: ToastController
  ) { }

  ngOnInit() {
    this.itemId = this.route.snapshot.paramMap.get('id');

    // Verifica se um ID de item foi encontrado na URL.
    if (this.itemId) {
      this.isNewItem = false; // Estamos editando um item existente.
      this.loadItem(); // Chama método para carregar os dados do item.
    }
  }

  async loadItem() {
    // Cria um controle de carregamento (loading spinner) com uma mensagem.
    const loading = await this.loadingController.create({
      message: 'Carregando item...'
    });

    // Apresenta o loading spinner na tela.
    await loading.present();

    // Chama o método getItem do DataService para obter o item pelo ID.
    // O operador ! (non-null assertion operator) informa ao TypeScript que itemId não será nulo aqui.
    this.dataService.getItem(this.itemId!).subscribe(res => {
      loading.dismiss(); // Dispensa o loading assim que a resposta for recebida.

      if (!res) {
        // Se o item não for encontrado, exibe um toast de erro.
        this.showToast('Item não encontrado!', 'danger');
        this.router.navigateByUrl('/home');
        return;
      }

      // Se tudo ocorrer bem, atribui os dados retornados à propriedade 'item' do componente.
      this.item = res;
    });
  }

  // Exibe um toast com uma mensagem.
  async showToast(msg: string, color = 'danger') {
    const toast = await this.toastController.create({
      message: msg,
      duration: 2000,
      color
    });
    toast.present();
  }
}


