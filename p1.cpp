#include<iostream>
class A {
public:
    A() = default;

    A(int a){
        std::cout<<"value of a is: "<<a<<std::endl;
    }
};

int main(){
    A a(5);
    return 0;
}