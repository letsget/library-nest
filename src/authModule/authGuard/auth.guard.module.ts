// auth-guard/auth-guard.module.ts
import { Module } from '@nestjs/common';
import { AuthGuard } from './auth.guard';

@Module({
  imports: [], // ← Убрать все импорты
  providers: [
    AuthGuard, // ← Регистрируем Guard напрямую, без useClass
  ],
  exports: [AuthGuard], // ← Экспортируем Guard
})
export class AuthGuardModule {}
