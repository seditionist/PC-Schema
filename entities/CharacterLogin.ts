/* eslint-disable indent */
import { Entity, Property, OneToOne, PrimaryKey } from '@mikro-orm/decorators/es';
import { Opt } from '@mikro-orm/core';
import { Character } from '../SchemaExports.js';

@Entity()
export class CharacterLogin {
    @OneToOne(() => Character, { primary: true })
    character!: Character;

    @PrimaryKey({ type: 'string', default: 'main' })
    profile: string & Opt = 'main';

    @Property({ type: 'number', default: 0 })
    loggedIn: number = 0;

    @Property({ type: 'datetime', nullable: true })
    loginTime?: Date;

    @Property({ type: 'number', default: 0 })
    loggedOut: number = 0;

    @Property({ type: 'datetime', nullable: true })
    logoutTime?: Date;
}
