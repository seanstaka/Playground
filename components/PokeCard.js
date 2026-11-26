import { ActivityIndicator, Image, StyleSheet, Text, View } from 'react-native';
import { useEffect, useState } from 'react';

const PokeCard = ({ pokemon }) => {
  const [pokemonData, setPokemonData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchPokeInfoFromApi();
  }, []);


  const fetchPokeInfoFromApi = async () => {
    try {
      // Step A: Send request across the web
      const response = await fetch(pokemon.url);

      if (!response.ok) {
        throw new Error('Server error: Status ${reponse.status}');
      }
      // Step B: Convert raw HTTP response into JavaScript objects
      const json = await response.json();
      // Step B2: Get the variety url for the pokemon
      const varietyUrl = json.varieties[0].pokemon.url;
      const varietyResponse = await fetch(varietyUrl);
      const varietyJson = await varietyResponse.json();

      // Step C: Update state with our new array

      setPokemonData(varietyJson);
    } catch (error) {
      console.error('Network Error:', error);
    } finally {
      // You can set a loading state here if needed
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
    <View style={styles.container}>
      {pokemonData && (
        <View>
          <Text>{pokemonData.name}</Text>
          <Text>{pokemonData.height}</Text>
          <Text>{pokemonData.weight}</Text>
          <Image source={{ url: pokemonData.sprites.front_default }} style={styles.image} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#81c7d3',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#000',
    padding: 10,
    margin: 10,
  },
  image: {
    width: 150,
    height: 150,
  },
});

export default PokeCard;