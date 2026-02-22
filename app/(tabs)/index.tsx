import { Stack } from 'expo-router';
import React from 'react';
import { Image, ImageBackground, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function BiodataScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ title: 'My Biodata', headerTransparent: true, headerTintColor: '#fff' }} />

      <ImageBackground 
        source={{ uri: 'https://i.postimg.cc/MT36v2JM/background.jpg' }} 
        style={styles.backgroundImage}
        resizeMode='cover'
      >
      
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View>
          <Image 
            source={{uri: 'https://i.postimg.cc/jjGnC76f/619f675f-72af-4a2b-900d-08367103b8f8.jpg'}} 
            style={styles.avatarImage} 
          />
          <Text style={styles.name}>Jed Cyrus S. Juario</Text>
          <Text style={styles.role}>Student / Athlete</Text>
        </View>

        {/* Info Cards */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>About Me</Text>
          <Text style={styles.aboutme}>
            I am a dedicated 3rd-year Bachelor of Science in Information Technology (BSIT) student 
            at the University of Science and Technology of Southern Philippines (USTP- CDO).
            </Text>
            <View style={{ height: 20 }} />
            <Text style={styles.aboutme}>
            My journey is defined by a balance of technical academic pursuit and high-level athletics.
            Having played tennis since the age of six, I developed a strong foundation of discipline and 
            resilience that I now channel into the sport of Pickleball. My current ambition is to achieve 
            professional status in the Pickleball circuit while concurrently advancing my expertise in the 
            IT industry. 
            </Text>
            <View style={{ height: 20 }} />
            <Text style={styles.aboutme}>
            I thrive in environments that require focus, strategic thinking, and a commitment 
            to continuous improvement both on the court and behind the screen.
            </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Basic Information</Text>
          <InfoRow label="Age" value="23" />
          <InfoRow label="Location" value="Virginia Homes, Iponan, CDOC" />
          <InfoRow label="Hobbies" value="Pickleball, Tennis, Photography" />
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Education</Text>
          <InfoRow label="Elementary" value="Iponan Elementary School" />
          <InfoRow label="G7 - G8" value="MOGCHS" />
          <InfoRow label="G9 - G10" value="Corpus Christi School" />
          <InfoRow label="G11 - Present" value="USTP-CDO" />
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Skills</Text>
          <Text style={styles.skillText}>• Python</Text>
          <Text style={styles.skillText}>• PC hardware assembly</Text>
          <Text style={styles.skillText}>• UI/UX Design</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Contact Information</Text>
          <InfoRow label="Phone Number" value="+639269673682" />
          <InfoRow label="Email" value="juariojedcyrus@gmail.com" />
          <InfoRow label="Facebook" value="Jed Cyrus Sagrado Juario" />
        </View>

        

      </ScrollView>
      </ImageBackground>
    </SafeAreaView>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}:</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backgroundImage: {
    flex: 1, 
    width: '100%',
    height: '100%',
  },
  scrollContainer: {
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  aboutme: {
    fontSize: 15,
    lineHeight: 20,
    color: '#334155',
    textAlign: 'justify',
  },
  
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#6366f1',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  avatarImage: {
    width: 150,           
    height: 150,          
    borderRadius: 75,     
    borderWidth: 4,
    borderColor: 'grey',
  },
  avatarText: {
    color: 'white',
    fontSize: 32,
    fontWeight: 'bold',
  },
  name: {
    fontSize: 24,
    color: 'white',
    fontWeight: 'bold',
  },
  role: {
    fontSize: 16,
    fontWeight:'bold',
    color: '#fffcfc',
  },
  card: {
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
    borderRadius: 12,
    padding: 20,
    marginBottom: 15,
    borderWidth: 2,
    borderColor: '#3a3a3a',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 10,
    color: '#111111',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 5,
  },
  label: {
    fontWeight: '600',
    color: '#19191a',
  },
  value: {
    color: '#151616',
  },
  skillText: {
    fontSize: 15,
    color: '#111111',
    marginBottom: 4,
  }
});