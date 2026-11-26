import { ActivityIndicator, Button, FlatList, Text, View } from 'react-native';
import { useState, useEffect } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

import LinkBar from '../components/LinkBar';
import PokeCard from '../components/PokeCard';


const pokemon = () => {
	const [pokemon, setPokemon] = useState([]);
	const [category, setCategory] = useState('');
	const [isLoading, setIsLoading] = useState(true);

	useEffect(() => {
		fetchPokemonFromApi();
	}, [category]);


	const fetchPokemonFromApi = async () => {
		try {
			// Step A: Send request across the web
			const response = await fetch(`https://pokeapi.co/api/v2/${category}`);

			if (!response.ok) {
				throw new Error('Server error: Status ${reponse.status}');
			}
			// Step B: Convert raw HTTP response into JavaScript objects
			const json = await response.json();

			// Step C: Update state with our new array
			//console.log(json);
			setPokemon(json);
		} catch (error) {
			console.error('Network Error:', error);
		} finally {
			setIsLoading(false);
		}
	};



	if (isLoading) {
		return (
			<View>
				<ActivityIndicator size="large" color="#38BDF8" />
				<Text>Fetching Pokemon...</Text>
			</View>
		);
	}

	return (
		<SafeAreaView>
			<LinkBar />

			<View>
				{
					pokemon.ability === undefined ? (
						<View>
							<FlatList
								data={pokemon.pokemon_entries}
								keyExtractor={(item) => item.pokemon_species.name}
								renderItem={({ item }) => <PokeCard pokemon={item.pokemon_species} />}
							/>
						</View>
					) : (
						<Button title="Fetch Pokemon" onPress={() => {
							setCategory('pokedex/1');
							setIsLoading(true);
							//console.log(pokemon);
						}} />
					)}
			</View>
		</SafeAreaView>
	);
}

export default pokemon;