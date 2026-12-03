pipeline {
    agent any

    environment {
        IMAGE = "ornek-app:${env.BUILD_NUMBER}"
    }

    triggers {
        pollSCM('H/2 * * * *')
    }

    stages {
        stage('Build') {
            steps {
                sh 'docker build -t $IMAGE -t ornek-app:latest .'
            }
        }
        stage('Test') {
            steps {
                sh 'docker run --rm $IMAGE npm test'
            }
        }
        stage('Deploy') {
            steps {
                sh '''
                    docker rm -f ornek-app || true
                    docker run -d --name ornek-app -p 3000:3000 ornek-app:latest
                '''
            }
        }
    }

    post {
        success { echo 'Yayinda: http://localhost:3000' }
        failure { echo 'Pipeline basarisiz, yayina alinmadi!' }
    }
}