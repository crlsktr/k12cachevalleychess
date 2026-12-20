import YAML from 'yaml';
import currentTournamentYaml from '../../tournament/current.yml?raw';

interface CurrentTournament {
	tournament: {
		ordinal: number;
		name: string;
		date_label: string;
		status: string;
		entry_fee: {
			label: string;
		};
		sponsor: string[];
		location: {
			name: string;
			address: string;
			city: string;
			state: string;
			postal_code: string;
		};
		schedule: {
			arrival_label: string;
			required_donation: string;
		};
	};
	registration: {
		required: boolean;
		onsite_registration_available: boolean;
		deadline: string;
		website: string;
		email: string;
		fields: string[];
	};
	format: {
		sections: {
			name: string;
		}[];
		time_control: {
			minutes_per_game: number;
			chess_clocks_required: boolean;
		};
	};
	rules: string[];
}

export const currentTournament = YAML.parse(currentTournamentYaml) as CurrentTournament;
