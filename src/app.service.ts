import { Inject, Injectable } from '@nestjs/common';
import { LoggerService } from './logger/logger.service';

@Injectable()
export class AppService {
  constructor(
    private loggerService: LoggerService,
    @Inject('LOGGER_DM') private log_s:string
  ){}
  getHello(): string {


    this.loggerService.log('Logger from App SErvice')
    console.log('Hello Worlds ____ > ' + this.log_s)
    return 'Hello World!';
  }
}
