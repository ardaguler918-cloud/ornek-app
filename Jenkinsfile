pipeline {
    agent any

    environment {
        IMAGE = "ornek-app:${env.BUILD_NUMBER}"
    }

    triggers {
        pollSCM('H/2 * * * *')
    }

    stages {
        stage('Syntax Check') {
            steps {
                sh '''
                    for f in *.js; do
                        echo "Sozdizimi kontrol ediliyor: $f"
                        docker run --rm --volumes-from jenkins -w "$WORKSPACE" node:20-alpine node --check "$f"
                    done
                    echo "package.json kontrol ediliyor"
                    docker run --rm --volumes-from jenkins -w "$WORKSPACE" node:20-alpine node -e "require('./package.json')"
                    echo "Sozdizimi kontrolu BASARILI"
                '''
            }
        }

        stage('Build Check') {
            steps {
                sh 'docker build -t $IMAGE .'
                sh '''
                    docker rm -f ornek-app-check || true
                    docker run -d --name ornek-app-check $IMAGE
                    for i in 1 2 3 4 5 6 7 8 9 10; do
                        if docker exec ornek-app-check wget -qO- http://localhost:3000/saglik; then
                            echo ""
                            echo "Build kontrolu BASARILI: uygulama ayaga kalkti"
                            exit 0
                        fi
                        sleep 1
                    done
                    echo "Build kontrolu BASARISIZ: uygulama baslamadi"
                    docker logs ornek-app-check
                    exit 1
                '''
            }
            post {
                always { sh 'docker rm -f ornek-app-check || true' }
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
                    docker tag $IMAGE ornek-app:latest
                    docker rm -f ornek-app || true
                    docker run -d --name ornek-app -p 3000:3000 ornek-app:latest
                '''
            }
        }
    }

    post {
        success { echo 'Tum kontroller gecti. Yayinda: http://localhost:3000' }
        failure { echo 'Kontrollerden biri basarisiz oldu. Uygulama canliya ALINMADI!' }
    }
}