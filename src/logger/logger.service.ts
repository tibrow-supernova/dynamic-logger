import { Inject, Injectable } from "@nestjs/common";

@Injectable()
export class LoggerService{
    constructor(@Inject('LOGGER_DM') private logger: string
){}

    log(message:string){
        console.log(`[${this.logger}] - ${message}`)
    }

}