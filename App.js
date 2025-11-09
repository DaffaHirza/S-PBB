import axios from 'axios';
import React, { useState, useEffect } from 'react';
import { Text, View, StyleSheet, ActivityIndicator } from 'react-native';
import Constants from 'expo-constants';
import styled from 'styled-components/native';

export default function App() {
  const [quizData, setQuizData] = useState(null);
  const [score, setScore] = useState(0);
  const [right, setRight] = useState(false);
  const [wrong, setWrong] = useState(false);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [disableAnswers, setDisableAnswers] = useState(false);

  useEffect(() => {
    // Get quiz data from API
    axios
      .get('https://13a0-36-73-32-101.ap.ngrok.io/api/quizzes', {
        headers: { 'ngrok-skip-browser-warning': 'true' },
      })
      .then((response) => setQuizData(response.data))
      .catch((error) => console.error(error));
  }, []);

  const handleAnswer = async (selectedOption) => {
    setDisableAnswers(true)

    try {
      const response = await axios.post(
        'https://13a0-36-73-32-101.ap.ngrok.io/api/jobsheets/submitOne',
        {
          quizId: quizData[questionIndex].id,
          answer: selectedOption,
        }
      );

      if (response.data.message === 'Jawabanmu benar, selamat!') {
        setRight(true);
        setScore(score + 1);
      } else {
        setWrong(true);
      }
    } catch (error) {
      console.error(error);
    }

    // Wait for 2 seconds before showing next question
    setTimeout(() => {
      setRight(false);
      setWrong(false);
      setQuestionIndex(questionIndex + 1);
      setDisableAnswers(false);
    }, 2000);
  };

  const renderQuiz = () => {
  if (!quizData) {
    return null; // or show a loading spinner
  }

  const currentQuestion = quizData[questionIndex];

  if (questionIndex === quizData.length) {
    return renderScore();
  }

  return (
    <>
      <Title>{currentQuestion.quiz}</Title>
      {right && <TitleRight>Jawabanmu Benar, Selamat!</TitleRight>}
      {wrong && <TitleWrong>Jawabanmu Salah!</TitleWrong>}
      <View>
        {currentQuestion.options.map((option) => (
          <Button
            key={option}
            disabled={disableAnswers}
            onPress={() => handleAnswer(option[0])}>
            <ButtonText>{option}</ButtonText>
          </Button>
        ))}
      </View>
      {questionIndex === quizData.length && renderScore()}
    </>
  );
};

  

  const resetQuiz = () => {
    setQuizData(null);
    setScore(0);
    setRight(false);
    setWrong(false);
    setQuestionIndex(0);
    setDisableAnswers(false);

    axios
      .get('https://13a0-36-73-32-101.ap.ngrok.io/api/quizzes', {
        headers: { 'ngrok-skip-browser-warning': 'true' },
      })
      .then((response) => setQuizData(response.data))
      .catch((error) => console.error(error));
  };

  const renderScore = () => (
    <>
      <Summary>
        Kamu Berhasil Menjawab {score} dari {quizData.length} soal
      </Summary>
      <Button onPress={resetQuiz}>
        <ButtonText>Ulangi</ButtonText>
      </Button>
    </>
  );

  return (
    <Container>
      {quizData ? (
        <>
          {renderQuiz()}
          {questionIndex === quizData.length && renderScore()}
        </>
      ) : (
        <ActivityIndicator size="large" color="#A52A2A" />
      )}
    </Container>
  );
}

const Container = styled.View`
  align-items: center;
  background-color: papayawhip;
  color: green;
  flex: 1;
  justify-content: center;
`;

const Title = styled.Text`
  color: #A52A2A;
  font-size: 24px;
  margin-bottom: 3px;
`;

const TitleRight = styled(Title)`
  color: green;
`;

const TitleWrong = styled(Title)`
  color: red;
`;

const Summary = styled(Title)`
  border: 1px solid;
  font-size: 16px;
  padding-bottom: 2px;
`;

const Button = styled.TouchableOpacity`
  background: #FFB6C1;
  border-radius: 20px;
  margin-bottom: 5px;
  padding: 10px 20px;
`;

const ButtonText = styled.Text`
  color: #1f2e1f;
  font-size: 18;
`;
