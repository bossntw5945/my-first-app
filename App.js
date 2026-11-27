import { StyleSheet, Text, View, Image, Button, Alert } from 'react-native'
import React, { useState } from 'react'

const DIRECT_IMAGE_URL =
  'https://i.pinimg.com/736x/a0/27/75/a02775131fe150b5ad5077f9896580dd.jpg'
const FALLBACK_IMAGE_URL = 'https://reactnative.dev/img/tiny_logo.png'

export default function App() {
  const [imgUri, setImgUri] = useState(DIRECT_IMAGE_URL)

  const handleGreet = () => {
    Alert.alert('สวัสดีครับ!', 'ยินดีต้อนรับสู่การ์ดแนะนำตัวของบอส (ณัฐวัฒน์)')
  }

  return (
    <View style={styles.screen}>
      <View style={styles.card}>
        <Image
          source={{ uri: imgUri }}
          style={styles.photo}
          onError={() => setImgUri(FALLBACK_IMAGE_URL)}
        />

        <Text style={styles.name}>ณัฐวัฒน์ ขุ้ยแขก (บอส)</Text>
        <Text style={styles.info}>ชั้น ปวช.2 • แผนกเทคโนโลยีสารสนเทศ</Text>

        <View style={styles.sectionBox}>
          <Text style={styles.sectionTitle}>งานอดิเรก / สิ่งที่ชอบ</Text>
          <Text style={styles.hobbyItem}>1. แต่งมอเตอร์ไซค์</Text>
          <Text style={styles.hobbyItem}>2. ตกปลา</Text>
          <Text style={styles.hobbyItem}>3. ทำเพลงแดนซ์</Text>
        </View>

        <View style={styles.buttonWrap}>
          <Button title="ทักทาย" color="#2563EB" onPress={handleGreet} />
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#0F172A',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20
  },
  card: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: '#1E293B',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    gap: 10,
    borderWidth: 1,
    borderColor: '#334155'
  },
  photo: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: '#38BDF8',
    marginBottom: 4
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#F8FAFC',
    textAlign: 'center'
  },
  info: {
    fontSize: 15,
    color: '#94A3B8',
    textAlign: 'center'
  },
  sectionBox: {
    width: '100%',
    backgroundColor: '#0F172A',
    borderRadius: 12,
    padding: 14,
    marginTop: 6,
    gap: 6
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#38BDF8',
    marginBottom: 2
  },
  hobbyItem: {
    fontSize: 15,
    color: '#E2E8F0'
  },
  buttonWrap: {
    width: '100%',
    marginTop: 8,
    borderRadius: 10,
    overflow: 'hidden'
  }
})