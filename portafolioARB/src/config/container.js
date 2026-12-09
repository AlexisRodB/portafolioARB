import { createGetProfile } from '@/application/use-cases/getProfile';
import { createGetTechStack } from '@/application/use-cases/getTechStack';
import { profileStaticAdapter } from '@/infrastructure/adapters/profileStaticAdapter';
import { technologiesStaticAdapter } from '@/infrastructure/adapters/technologiesStaticAdapter';

export const getProfile = createGetProfile(profileStaticAdapter);
export const getTechStack = createGetTechStack(technologiesStaticAdapter);
