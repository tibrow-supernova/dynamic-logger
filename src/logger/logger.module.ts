import { DynamicModule, Module } from "@nestjs/common";
import { LoggerService } from "./logger.service";

@Module({
    imports:[],
    providers:[],
    controllers:[],
    exports:[]
})

export class LoggerModule{

    static forRoot(prefix: string): DynamicModule{

        return{
            module:LoggerModule,
            providers:[{
                provide:'LOGGER_DM',
                useValue:prefix
            },
            LoggerService
        ],
        exports:[LoggerService, 'LOGGER_DM']
        }
    }

}