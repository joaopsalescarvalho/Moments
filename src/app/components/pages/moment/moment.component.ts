import { Component } from '@angular/core';
import { Router,ActivatedRoute, RouterLink } from '@angular/router';
import { Moment } from '../../../Moments';
import { environment } from '../../../../environments/environment';
import { MomentService } from '../../../services/moment.service';
import { NgFor, NgIf } from '@angular/common';
import { faTimes,faEdit } from '@fortawesome/free-solid-svg-icons';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { MessagesService } from '../../../services/messages.service';
import { Coment } from '../../../Coment';
import { FormGroup,FormGroupDirective,FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { ComentService } from '../../../services/coment.service';

@Component({
  selector: 'app-moment',
  standalone: true,
  imports: [NgIf,FaIconComponent,RouterLink,NgFor,ReactiveFormsModule],
  templateUrl: './moment.component.html',
  styleUrl: './moment.component.css'
})
export class MomentComponent {
  moment?: Moment;
  baseApiUrl = environment.baseApiUrl;
  
  faTimes = faTimes;
  faEdit = faEdit;

  comentForm!: FormGroup

  constructor(  private momntService : MomentService,
    private route: ActivatedRoute,
    private messageService: MessagesService,
    private router: Router,
    private comentService: ComentService,
  ){

  }

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'))
    this.momntService.getMoment(id).subscribe( item => this.moment = item.data)

    this.comentForm = new FormGroup({
      text: new FormControl('',[Validators.required]),
      username: new FormControl('',[Validators.required]),
    })

  }

  get text(){
    return this.comentForm.get('text')!
  }

  get username(){
    return this.comentForm.get('username')!
  }

  async removeHandler(id: number){
    await this.momntService.removeMoment(id).subscribe()
    
    this.messageService.add('Momento excluido com sucesso!')

    this.router.navigate(['/'])
  }

  async onSubmit(formDirective: FormGroupDirective){

    if(this.comentForm.invalid){
      return
    }

    const data: Coment = this.comentForm.value

    data.momentId = Number(this.moment!.id)

    await this.comentService.createComment(data).subscribe((coment) => this.moment!.coments!.push(coment.data))

    this.messageService.add('Comentário adicionado!')

    // reseta o form
    this.comentForm.reset()
    formDirective.resetForm()

  }
}
