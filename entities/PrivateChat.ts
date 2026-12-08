/* eslint-disable indent */
import { Entity, ManyToOne, PrimaryKey, Property } from '@mikro-orm/decorators/es';
import { Opt } from '@mikro-orm/core';
import { Character } from '../SchemaExports.js';

@Entity()
export class PrivateChat {
    @PrimaryKey({ unique: true, type: 'number' })
    id!: number;

    @ManyToOne(() => Character, { joinColumn: 'character_id' })
    character!: Character;

    @Property({ type: 'string', default: 'main' })
    profile: string & Opt = 'main';

    @Property({ type: 'datetime' })
    timestamp!: Date;

    @Property({ type: 'number' })
    coord!: number;

    @ManyToOne(() => Character, { joinColumn: 'recipient_id' })
    recipient!: Character;

    @Property({ type: 'string' })
    message!: string;
}
