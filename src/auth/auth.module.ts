import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { PrismaModule } from '../prisma/prisma.module';
import { JwtModule } from '@nestjs/jwt';
import { TenantContextModule } from '../tenant-context/tenant-context.module';
import { TenantInjectorGuard } from './tenant-injector/tenant-injector.guard';

@Module({
    imports: [
        PrismaModule,
        TenantContextModule,
        JwtModule.register({
            secret: 'secretKey', // Em produção, usar env var!
            signOptions: { expiresIn: '1d' },
        }),
    ],
    controllers: [AuthController],
    providers: [AuthService, TenantInjectorGuard],
    exports: [AuthService, TenantInjectorGuard, JwtModule],
})
export class AuthModule { }
